# Semi Design adaptation

This Skill uses Semi Design as a foundation reference, not as a screenshot library.

Semi Design contributes a stable enterprise baseline:

- an 8-based spacing rhythm with explicit intermediate steps;
- a restrained type scale and clear 400/600 weight roles;
- compact 3/6/12 radius families;
- semantic brand, success, warning and danger colors;
- a data palette from Semi DV that separates categories without random decoration;
- a system principle of strong defaults with controlled customization.

## Whiteboard translation

Apply the source system to the whiteboard medium:

1. Keep body copy at 16px or larger. Product UI sizes below that are not suitable for a zoomed board.
2. Use spacing, alignment and type before brand color to establish hierarchy.
3. Use blue for navigation, anchors and primary measured series. Do not color every card blue.
4. Use green, orange and red only when the source has an explicit success, warning or danger state.
5. For peer progress measures, use one blue family. For real categories, use the Semi DV categorical palette.
6. Use direct labels on charts and keep units, targets and denominators visible.
7. Keep topology, data and narrative forms visually distinct; a shared token system does not require identical containers.

## What not to copy

Do not bring interactive widgets, hover states, dense 12px labels, shadows or component-library chrome
into a Feishu whiteboard. The board should inherit Semi's discipline, not imitate a web application.

The exact source tokens used by this Skill are recorded in `assets/semi-foundation.json`.
