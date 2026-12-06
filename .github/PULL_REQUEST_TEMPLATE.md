## Summary

<!-- Briefly describe what this PR adds or changes in the 3D CAD viewer, simulation, drawings, or BOM. -->

## Related Spec / Issue

- Docs / Issue: <!-- e.g. docs/WALL_MOUNT_SPEC.md or #1 -->

## Verification Checklist

- [ ] App serves cleanly over HTTP (`python3 -m http.server 8000`) with zero browser console errors or 404s.
- [ ] All relative ES module imports use exact case-matching paths for GitHub Pages compatibility.
- [ ] All 4 piping architectures (`left_right`, `rear_chase`, `thru_deck`, `side_risers`) report **0 clashes**.
- [ ] 1D Hydraulic Flow Simulator advances cleanly without errors.
- [ ] 2D Drawings Studio renders all sheets and exports valid SVG / DXF / Cut-List CSV.
- [ ] Interactive BOM counts and focus beacons are up to date.
