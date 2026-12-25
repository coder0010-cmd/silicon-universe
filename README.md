# SILICON UNIVERSE — Interactive GPU Architecture & Semiconductor Lab

Standalone scientific digital twin and interactive educational simulator exploring an **NVIDIA Ada Lovelace (AD102, Compute Capability 8.9 / `sm_89`)** educational architecture profile — from external triple-slot cooling assembly down to CMOS logic gates, MOSFET inversion channels, SRAM/DRAM bitcells, and diamond-cubic silicon lattices.

## Architecture Highlights
- **10 Nested 3D Scales (Three.js + OrbitControls):**
  - `Level 0`: Complete RTX-class GPU card assembly (20 independently selectable physical parts, separate explode sliders for Cooler / Die / Memory / PCB / Backplate, Cutaway, X-Ray, Isolate, Hide/Reveal).
  - `Level 1`: AD102 full-die reference floorplan (12 GPCs, 96 MB L2 cache crossbar with live data pulses, 12 memory controllers/PHYs, ROPs, GigaThread, PCIe Gen 4, Display Engine, NVENC, NVDEC, plus NVLink absence note).
  - `Levels 2–4`: GPC → TPC → SM (`sm_89`) with 128 instanced FP32/INT32 CUDA cores, 4 Tensor Cores, 1 RT Core, 4 TMUs, 2 FP64 cores, 256 KB Register File, 128 KB L1/Shared, LD/ST, and SFUs.
  - `Levels 5–9`: CUDA FMA ALU pipeline → Interactive CMOS NOT/NAND Gate → Dynamic 3D MOSFET cross-section (`V_GS` controls inversion channel, depletion zone & drifting electrons) → 6T SRAM / 1T1C DRAM cells → Diamond-cubic Silicon crystal lattice with P/B dopants.
- **15 Educational Sections** & **11 Physics Domains (A–K)** with verified equations.
- **13 Live Interactive Simulations** (MOSFET, CMOS Inverter, Logic Gates/Adder/DFF, Bandgap Varshni, PN Junction, 6T SRAM, 1T1C DRAM refresh, GPU Thermal R_th network, Quadratic Power & VRM, Memory Hierarchy, Warps/Divergence, BVH Ray Tracing, Tensor Core 4×4 MMA).
- **Dual-Level Inspector (`Beginner` / `Engineering`)** + **Global Search (`Ctrl+K`)**.

## Scientific References
- [NVIDIA Ada GPU Architecture Whitepaper (AD102)](https://images.nvidia.com/aem-dam/Solutions/geforce/ada/nvidia-ada-gpu-architecture.pdf)
- [NVIDIA Ada Tuning Guide (CC 8.9)](https://docs.nvidia.com/cuda/ada-tuning-guide/index.html)
- [CUDA Programming Guide](https://docs.nvidia.com/cuda/cuda-programming-guide/index.html)

## Development
```bash
npm install
npm run dev
npm run lint
npm run build
```

> **Future NEXORA Integration:** Built with `base: './'`, modular `src/` architecture, and zero dependencies on external sites—ready to mount cleanly under a `/silicon-universe` route or embed as a standalone submodule.
