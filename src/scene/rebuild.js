import { M, getPlateRearZ } from '../config/constants.js';
import { state } from '../state/appState.js';
import { applyShadingMode } from '../three/materials.js';
import { buildDinRails } from './enclosure.js';
import { buildPumpShelf } from './pumpShelf.js';
import { buildPvcStack } from './pvcWells.js';
import { buildRail3Clips, buildGlandBulkhead, buildFluidLoomingHardware } from './hardware.js';
import { buildPiping } from './piping.js';
import { buildWiring, buildWallTool, buildRatchetGhost } from './wiringAndTools.js';
import { build3DDimensions } from './dimensions.js';
import { renderBom } from '../bom/bomTracker.js';
import { renderActiveDrawing } from '../drawings/drawingsStudio.js';

export function rebuildAll() {
  buildDinRails();
  buildPumpShelf();
  buildRatchetGhost(state.rail1Y - 12.0 + M.downpipeH);
  buildPvcStack();
  buildRail3Clips();
  buildGlandBulkhead();
  buildFluidLoomingHardware();
  buildPiping();
  buildWiring();
  buildWallTool();
  build3DDimensions();
  applyShadingMode();

  const doorClear = (M.encD - 1.5) - (getPlateRearZ() + M.downpipeTotalZ);
  document.getElementById('hud-fit-badge').textContent = `DOOR +${doorClear.toFixed(1)} mm`;
  const headroom = (state.rail2Y - 74.0) - (state.rail1Y - 12.0 + M.downpipeH);
  document.getElementById('hud-headroom').textContent = `${headroom.toFixed(1)} mm`;
  renderBom();
  if (!document.getElementById('drawings-modal').classList.contains('hidden')) renderActiveDrawing();
}
