"""Check an editable motion storyboard in frame units; local input, JSON output."""
import argparse
import json
import sys
from pathlib import Path

MAX_INPUT = 2_000_000


def validate(data):
    errors, warnings = [], []
    if not isinstance(data, dict):
        return {'ok': False, 'errors': ['Expected a JSON object'], 'warnings': []}
    fps = data.get('fps')
    total = data.get('duration_frames')
    scenes = data.get('scenes')
    if type(fps) is not int or not 1 <= fps <= 240:
        errors.append('fps must be an integer from 1 to 240')
    if type(total) is not int or total <= 0:
        errors.append('duration_frames must be a positive integer')
    if not isinstance(scenes, list) or not scenes or len(scenes) > 10000:
        errors.append('scenes must contain 1 to 10000 objects')
    if errors:
        return {'ok': False, 'errors': errors, 'warnings': warnings}
    cursor, ids = 0, set()
    for i, scene in enumerate(scenes, 1):
        if not isinstance(scene, dict):
            errors.append(f'Scene {i}: expected an object')
            continue
        sid = scene.get('id')
        if not isinstance(sid, str) or not sid.strip():
            errors.append(f'Scene {i}: missing id')
        elif sid in ids:
            errors.append(f'Scene {i}: duplicate id {sid}')
        else:
            ids.add(sid)
        start, end = scene.get('in_frame'), scene.get('out_frame')
        if type(start) is not int or type(end) is not int or not 0 <= start < end <= total:
            errors.append(f'Scene {i}: invalid frame range')
            continue
        if start > cursor:
            errors.append(f'Scene {i}: gap of {start-cursor} frames before scene')
        elif start < cursor:
            errors.append(f'Scene {i}: overlap or out-of-order start by {cursor-start} frames')
        cursor = max(cursor, end)
        caption = scene.get('caption', '')
        if not isinstance(caption, str):
            errors.append(f'Scene {i}: caption must be text')
        elif caption.strip() and (end-start)/fps < 1:
            warnings.append(f'Scene {i}: caption lasts under one second; visually verify reading time')
        if not isinstance(scene.get('visual'), str) or not scene['visual'].strip():
            warnings.append(f'Scene {i}: visual plan is missing')
    if cursor != total:
        errors.append(f'Final scene ends at frame {cursor}, expected {total}')
    return {'ok': not errors, 'fps': fps, 'duration_frames': total,
            'duration_seconds': round(total/fps, 6), 'scene_count': len(scenes),
            'errors': errors, 'warnings': warnings,
            'limits': 'Timing only; no visual, audio, language or AE runtime verification.'}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('input', type=Path, help='User-selected local JSON file')
    args = parser.parse_args()
    try:
        with args.input.open('rb') as stream:
            raw = stream.read(MAX_INPUT+1)
        if len(raw) > MAX_INPUT:
            raise ValueError('Input exceeds 2 MB')
        data = json.loads(raw.decode('utf-8-sig'))
        result = validate(data)
    except (OSError, UnicodeError, ValueError, RecursionError) as exc:
        result = {'ok': False, 'errors': [str(exc)], 'warnings': []}
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result['ok'] else 1


if __name__ == '__main__':
    sys.exit(main())
