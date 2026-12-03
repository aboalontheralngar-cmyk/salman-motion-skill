"""Convert SVG path data M/L/H/V/C/S/Q/T/Z to AE Bezier subpaths.

Absolute and relative commands are supported. Elliptical arcs (A/a) must first
be converted to cubic Beziers. Unsupported/malformed input fails explicitly.
This parses path data only, not SVG transforms, fills or complete documents.
"""
import math
import re

TOKEN = re.compile(r'[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?|[A-Za-z]|[\s,]+')
ARITY = {'M': 2, 'L': 2, 'H': 1, 'V': 1, 'C': 6, 'S': 4, 'Q': 4, 'T': 2}


def parse_svg_path_to_ae_subpaths(d_str, center_x=0.0, center_y=0.0, scale=1.0):
    if not isinstance(d_str, str) or len(d_str) > 2_000_000:
        raise ValueError('Expected SVG path data of at most 2 million characters')
    if not all(isinstance(x, (int, float)) and math.isfinite(x) for x in (center_x, center_y, scale)) or scale == 0:
        raise ValueError('Center and nonzero scale must be finite')
    tokens, pos = [], 0
    for match in TOKEN.finditer(d_str):
        if match.start() != pos:
            raise ValueError(f'Invalid SVG path token at offset {pos}')
        pos = match.end()
        t = match.group()
        if not all(c.isspace() or c == ',' for c in t):
            tokens.append(t)
    if pos != len(d_str):
        raise ValueError(f'Invalid SVG path token at offset {pos}')
    if not tokens:
        return []
    if tokens[0] not in ('M', 'm'):
        raise ValueError('SVG path must begin with M or m')
    result, verts, incoming, outgoing = [], [], [], []
    current = start = (0.0, 0.0)
    previous = None
    cubic_control = quad_control = None
    command, i = None, 0

    def transformed(point):
        return [round((point[0]-center_x)*scale, 2), round((point[1]-center_y)*scale, 2)]

    def tangent(point, origin):
        return [round((point[0]-origin[0])*scale, 2), round((point[1]-origin[1])*scale, 2)]

    def finish(closed):
        if verts:
            result.append({'closed': closed, 'v': [transformed(p) for p in verts],
                           'i': incoming[:], 'o': outgoing[:]})
        verts.clear(); incoming.clear(); outgoing.clear()

    def add_point(point):
        verts.append(point); incoming.append([0.0, 0.0]); outgoing.append([0.0, 0.0])

    def add_cubic(c1, c2, end):
        outgoing[-1] = tangent(c1, current)
        add_point(end)
        incoming[-1] = tangent(c2, end)

    def reflect(point):
        return (2*current[0]-point[0], 2*current[1]-point[1])

    while i < len(tokens):
        if tokens[i].isalpha():
            command = tokens[i]
            i += 1
            kind = command.upper()
            if kind == 'Z':
                if not verts:
                    raise ValueError('Close command has no open subpath')
                if len(verts)>1 and verts[-1] == verts[0]:
                    incoming[0] = incoming[-1]
                    verts.pop(); incoming.pop(); outgoing.pop()
                finish(True)
                current = start
                command, previous, cubic_control, quad_control = None, 'Z', None, None
                continue
            if kind not in ARITY:
                raise ValueError(f'Unsupported SVG command {command}; convert arcs to cubic curves first')
        elif command is None:
            raise ValueError(f'Expected an SVG command at token {i}')
        kind = command.upper()
        count = ARITY[kind]
        if i+count > len(tokens) or any(t.isalpha() for t in tokens[i:i+count]):
            raise ValueError(f'Incomplete {command} command at token {i}')
        values = [float(t) for t in tokens[i:i+count]]
        if not all(math.isfinite(x) for x in values):
            raise ValueError('Non-finite path coordinate')
        i += count
        relative = command.islower()

        def point(x, y):
            return (x+current[0], y+current[1]) if relative else (x,y)

        if kind == 'M':
            finish(False)
            current = start = point(*values)
            add_point(current)
            command = 'l' if relative else 'L'
        else:
            if not verts:
                start = current
                add_point(current)
            if kind == 'L':
                end = point(*values); add_point(end)
            elif kind == 'H':
                end = (current[0]+values[0] if relative else values[0], current[1]); add_point(end)
            elif kind == 'V':
                end = (current[0], current[1]+values[0] if relative else values[0]); add_point(end)
            elif kind == 'C':
                c1, c2, end = point(*values[:2]), point(*values[2:4]), point(*values[4:])
                add_cubic(c1, c2, end); cubic_control = c2
            elif kind == 'S':
                c1 = reflect(cubic_control) if previous in ('C','S') and cubic_control is not None else current
                c2, end = point(*values[:2]), point(*values[2:])
                add_cubic(c1, c2, end); cubic_control = c2
            else:
                if kind == 'Q':
                    q, end = point(*values[:2]), point(*values[2:])
                else:
                    q = reflect(quad_control) if previous in ('Q','T') and quad_control is not None else current
                    end = point(*values)
                c1 = tuple(current[k]+(q[k]-current[k])*2/3 for k in (0,1))
                c2 = tuple(end[k]+(q[k]-end[k])*2/3 for k in (0,1))
                add_cubic(c1,c2,end); quad_control = q
            current = end
        previous = kind
        if kind not in ('C','S'): cubic_control = None
        if kind not in ('Q','T'): quad_control = None
    finish(False)
    if any(not math.isfinite(n) for path in result for key in ('v','i','o') for pair in path[key] for n in pair):
        raise ValueError('Transformed SVG coordinates overflow')
    return result
