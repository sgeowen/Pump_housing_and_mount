## Summary

<!-- Briefly describe what this PR adds or changes in the 3D CAD viewer, simulation, drawings, or BOM. -->

## Related Spec / Issue

- Docs / Issue: <!-- e.g. docs/WALL_MOUNT_SPEC.md or #1 -->

## Verification Checklist

- [ ] Rebuilt `pump-housing-cad.html` via `node scripts/build.mjs` after editing `src/` or `styles/cad.css`.
- [ ] Verified `pump-housing-cad.html` opens cleanly both via HTTP and directly from disk (`file://`) with zero browser console errors or warnings.
- [ ] Checked desktop and mobile viewports for zero UI overlap.
- [ ] All 4 piping architectures (`left_right`, `rear_chase`, `thru_deck`, `side_risers`) report **0 clashes**.
- [ ] 1D Hydraulic Flow Simulator advances cleanly without errors.
- [ ] 2D Drawings Studio renders all sheets and exports valid SVG / DXF / Cut-List CSV.
- [ ] Interactive BOM counts and focus beacons are up to date.
