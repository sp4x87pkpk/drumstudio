// Single source of truth ES module for Drum Studio (5.90m x 3.60m x 2.90m).
// Synchronized with studio-spec.json (run `python3 scripts/verify.py --sync-config` after editing studio-spec.json).
// Coordinate system (meters):
//   X: 0.00 (A2 entrance wall) -> 5.90 (A1 rear sealed wall)
//   Y: 0.00 (B1 left long wall) -> 3.60 (B2 right long wall / door hinge side)
//   Z: 0.00 (floor) -> 2.90 (ceiling)

export const STUDIO_SPEC = {
  "meta": {
    "schemaVersion": "1.0.0",
    "baselineCommit": "0451aec",
    "updatedAt": "2026-12-15",
    "coordinateSystem": {
      "units": "meters",
      "x": "0.00 (A2 entrance wall) -> 5.90 (A1 rear sealed wall)",
      "y": "0.00 (B1 left long wall) -> 3.60 (B2 right long wall / door hinge side)",
      "z": "0.00 (floor) -> 2.90 (ceiling)"
    }
  },
  "studio": {
    "L": 5.9,
    "W": 3.6,
    "H": 2.9,
    "wallThickness": 0.12,
    "areaSqm": 21.24,
    "areaPing": 6.42,
    "volumeCbm": 61.6,
    "beamA1": {
      "xStart": 4.615,
      "xCenter": 4.7475,
      "xEnd": 4.88,
      "width": 0.265,
      "depth": 0.345,
      "zBottom": 2.555,
      "gapToA1": 1.02,
      "xFromA1Center": 1.1525
    },
    "beamA2": {
      "xStart": 0.0,
      "xEnd": 0.15,
      "width": 0.15,
      "depth": 0.345,
      "zBottom": 2.555
    },
    "a2": {
      "leftSolidEndY": 1.2,
      "winStartY": 1.2,
      "winEndY": 2.7,
      "winW": 1.5,
      "winH": 1.6,
      "winZBottom": 0.955,
      "winZTop": 2.555,
      "doorStartY": 2.7,
      "doorEndY": 3.6,
      "doorW": 0.9,
      "doorH": 2.065,
      "doorHingeSide": "B2",
      "doorSwing": "outward",
      "transomStartY": 2.7,
      "transomEndY": 3.506,
      "transomW": 0.806,
      "transomH": 0.49,
      "transomMeasuredHCm": 49.5,
      "transomZBottom": 2.065,
      "transomZTop": 2.555
    },
    "a1": {
      "leftSolidEndY": 0.695,
      "winLeftStartY": 0.695,
      "winLeftEndY": 1.8,
      "winLeftW": 1.105,
      "winRightStartY": 1.8,
      "winRightEndY": 2.715,
      "winRightW": 0.915,
      "winTotalW": 2.02,
      "winH": 1.865,
      "winZBottom": 1.035,
      "winZTop": 2.9,
      "doorStartY": 2.715,
      "doorEndY": 3.6,
      "doorW": 0.885,
      "doorExposedH": 0.46,
      "doorBoardH": 2.44,
      "doorBoardZBottom": 0.46,
      "doorBoardZTop": 2.9
    }
  },
  "ac": {
    "brand": "SAMPO",
    "modelIndoor": "AM-NF50DC",
    "modelOutdoor": "AU-NF50DC",
    "capacityKw": 5.0,
    "weightKg": 12,
    "wall": "A1",
    "width": 0.915,
    "height": 0.322,
    "depth": 0.241,
    "topGap": 0.15,
    "sideClearanceMin": 0.15,
    "centerY": 1.8,
    "yStart": 1.3425,
    "yEnd": 2.2575,
    "clearanceYStart": 1.1925,
    "clearanceYEnd": 2.4075,
    "zTop": 2.75,
    "zBottom": 2.428,
    "belowRawBeamBottomM": 0.127,
    "belowWrappedBeamBottomM": 0.077,
    "belowPanelTopClearanceM": 0.078,
    "notes": [
      "聲寶時尚系列變頻冷暖 AM-NF50DC / AU-NF50DC（5.0 kW），室內機 91.5 × 32.2 × 24.1 cm。",
      "安裝於 A1 後牆雙封窗接縫水平置中（y = 1.3425 ~ 2.2575 m），頂緣離天花板 15 cm，左右各預留 15 cm 淨空（y = 1.19 ~ 2.41 m）。",
      "機底 z = 2.428 m，低於原始水泥梁底（2.555 m）12.7 cm、低於 5 cm 三面包覆梁底（2.505 m）7.7 cm。"
    ]
  },
  "paint": {
    "ceilingColor": "#7896A3",
    "ceilingName": "虹牌 450 平光水泥漆（電腦調色 2232 色卡 N206-6 莫蘭迪藍）",
    "ceilingCode": "N206-6",
    "wallColor": "#F3EEE1",
    "wallName": "虹牌 450 平光水泥漆（#4092 百合白）",
    "wallCode": "#4092",
    "defaultPanelFabric": "fb04",
    "defaultPanelColor": "#CECAC1",
    "curtainColor": "#73383A",
    "areas": {
      "ceilingAndBeamsSqm": 26.8,
      "solidWallsSqm": 41.2,
      "excludedWoodSqm": 11.4
    }
  },
  "lighting": {
    "standard": "EN 12464-1",
    "trackZ": 2.86,
    "mainTracks": [
      {
        "id": "T1",
        "name": "主左長軌（迴路一＋二）",
        "y": 0.85,
        "xStart": 0.5,
        "xEnd": 4.55,
        "lengthM": 4.05,
        "nominalStopX": 4.5,
        "circuits": [
          "C1",
          "C2"
        ]
      },
      {
        "id": "T2",
        "name": "主右長軌（迴路一＋二）",
        "y": 2.75,
        "xStart": 0.5,
        "xEnd": 4.55,
        "lengthM": 4.05,
        "nominalStopX": 4.5,
        "circuits": [
          "C1",
          "C2"
        ]
      }
    ],
    "recessTrack": {
      "id": "T3",
      "name": "A1 梁後凹槽短軌（迴路三）",
      "x": 5.2,
      "yStart": 0.6,
      "yEnd": 3.0,
      "lengthM": 2.4,
      "spotYs": [
        1.1,
        2.5
      ],
      "circuits": [
        "C3"
      ]
    },
    "circuits": {
      "C1": {
        "name": "迴路一：主軌防眩線條燈",
        "fixtureLengthM": 1.0,
        "centersX": [
          1.3,
          3.2
        ],
        "centersY": [
          0.85,
          2.75
        ]
      },
      "C2": {
        "name": "迴路二：主軌 COB 重點射燈",
        "centersX": [
          2.25,
          4.25
        ],
        "centersY": [
          0.85,
          2.75
        ]
      },
      "C3": {
        "name": "迴路三：梁後凹槽輪廓／洗牆射燈",
        "x": 5.2,
        "centersY": [
          1.1,
          2.5
        ]
      }
    }
  },
  "ceilingAcoustic": {
    "cloudDrop": 0.18,
    "cloudThickness": 0.05,
    "cloudLenX": 1.2,
    "cloudLenY": 0.6,
    "cloudCenterZ": 2.695,
    "cloudBottomZ": 2.67,
    "clouds": [
      {
        "id": "C1",
        "cx": 2.65,
        "cy": 1.18
      },
      {
        "id": "C2",
        "cx": 2.65,
        "cy": 1.8
      },
      {
        "id": "C3",
        "cx": 2.65,
        "cy": 2.42
      },
      {
        "id": "C4",
        "cx": 3.9,
        "cy": 1.18
      },
      {
        "id": "C5",
        "cx": 3.9,
        "cy": 1.8
      },
      {
        "id": "C6",
        "cx": 3.9,
        "cy": 2.42
      }
    ],
    "beamWrap": {
      "sides": [
        "front",
        "bottom",
        "back"
      ],
      "thickness": 0.05,
      "wrappedXStart": 4.565,
      "wrappedXEnd": 4.93,
      "wrappedBottomZ": 2.505
    },
    "slantCorner": {
      "mode": "slant45",
      "count": 2,
      "panelFaceWidth": 0.6,
      "panelLength": 1.18,
      "panelThickness": 0.1,
      "angleDeg": 45,
      "panels": [
        {
          "id": "S1",
          "side": "B1",
          "yStart": 0.01,
          "yCenter": 0.6,
          "yEnd": 1.19
        },
        {
          "id": "S2",
          "side": "B2",
          "yStart": 2.41,
          "yCenter": 3.0,
          "yEnd": 3.59
        }
      ],
      "ceilTouchX": 5.476,
      "frontMostX": 5.405,
      "wallTouchZ": 2.476,
      "lowestZ": 2.405
    }
  },
  "wallAcoustic": {
    "standardGap": 0.075,
    "customGap": 0.02,
    "thickness": 0.05,
    "standardPanelCountTotal": 15,
    "standardWallPanelCount": 9,
    "standardCloudPanelCount": 6,
    "a1PanelTopAlignedZ": 2.35,
    "a1DoorOption": "B",
    "standardPanels": [
      {
        "id": "W-B1-1",
        "wall": "B1",
        "x": 1.4,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-B1-2",
        "wall": "B1",
        "x": 2.45,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-B1-3",
        "wall": "B1",
        "x": 3.55,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-B1-4",
        "wall": "B1",
        "x": 4.35,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-B2-1",
        "wall": "B2",
        "x": 1.4,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-B2-2",
        "wall": "B2",
        "x": 2.45,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-B2-3",
        "wall": "B2",
        "x": 3.55,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-B2-4",
        "wall": "B2",
        "x": 4.35,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2
      },
      {
        "id": "W-A2-L",
        "wall": "A2",
        "x": 0.0,
        "y": 0.6,
        "z": 1.555,
        "w": 0.6,
        "h": 1.2
      }
    ],
    "customPanels": [
      {
        "id": "C-A1-D1",
        "wall": "A1",
        "label": "A1 封門上板",
        "yStart": 2.715,
        "yEnd": 3.6,
        "zStart": 1.175,
        "zEnd": 2.35,
        "wCm": 88.5,
        "hCm": 117.5,
        "color": "#5b8a72"
      },
      {
        "id": "C-A1-D2",
        "wall": "A1",
        "label": "A1 封門下板",
        "yStart": 2.715,
        "yEnd": 3.6,
        "zStart": 0.0,
        "zEnd": 1.175,
        "wCm": 88.5,
        "hCm": 117.5,
        "color": "#5b8a72"
      },
      {
        "id": "C-A1-WR",
        "wall": "A1",
        "label": "A1 封窗右板",
        "yStart": 1.8,
        "yEnd": 2.715,
        "zStart": 1.035,
        "zEnd": 2.35,
        "wCm": 91.5,
        "hCm": 131.5,
        "color": "#5b7fa6"
      },
      {
        "id": "C-A1-WL",
        "wall": "A1",
        "label": "A1 封窗左板",
        "yStart": 0.695,
        "yEnd": 1.8,
        "zStart": 1.035,
        "zEnd": 2.35,
        "wCm": 110.5,
        "hCm": 131.5,
        "color": "#4a909e"
      },
      {
        "id": "C-A2-W1",
        "wall": "A2",
        "label": "A2 封窗左板",
        "yStart": 1.2,
        "yEnd": 1.95,
        "zStart": 0.955,
        "zEnd": 2.555,
        "wCm": 75.0,
        "hCm": 160.0,
        "color": "#b87d56"
      },
      {
        "id": "C-A2-W2",
        "wall": "A2",
        "label": "A2 封窗右板",
        "yStart": 1.95,
        "yEnd": 2.7,
        "zStart": 0.955,
        "zEnd": 2.555,
        "wCm": 75.0,
        "hCm": 160.0,
        "color": "#b87d56"
      },
      {
        "id": "C-A2-TR",
        "wall": "A2",
        "label": "A2 門上氣窗",
        "yStart": 2.7,
        "yEnd": 3.506,
        "zStart": 2.065,
        "zEnd": 2.555,
        "wCm": 80.6,
        "hCm": 49.0,
        "measuredHCm": 49.5,
        "color": "#8b7299"
      }
    ],
    "cornerTraps": [
      {
        "id": "BT-A2-B1",
        "corner": "A2-B1",
        "xCenter": 0.175,
        "yCenter": 0.175,
        "size": 0.35,
        "height": 2.535
      },
      {
        "id": "BT-A1-B1",
        "corner": "A1-B1",
        "xCenter": 5.725,
        "yCenter": 0.175,
        "size": 0.35,
        "height": 2.535
      }
    ],
    "notes": [
      "常規吸音板（60 × 120 × 5 cm）共 15 片：天花板吸音雲 6 片 ＋ B1 牆 4 片 ＋ B2 牆 4 片 ＋ A2 左實牆 1 片。",
      "A1 左實牆（寬 69.5 cm）取消原 60 × 120 常規板，保留 A1-B1 35 cm 落地低頻陷阱柱與剩餘 34.5 cm 百合白牆面留白。",
      "A1 封門與雙封窗客製板採選項 B，上緣統一水平切齊 z = 2.350 m（距冷氣機底 2.428 m 留 7.8 cm 淨空，距頂角 45° 斜掛下緣 2.405 m 留 5.5 cm 縫）。"
    ]
  },
  "floor": {
    "defaultStyle": "dark",
    "color": "#5A3E2B",
    "direction": "長向（沿 590.0 cm 縱深方向，A2 至 A1）",
    "netAreaSqm": 21.24,
    "netAreaPing": 6.42
  }
};

export const META = STUDIO_SPEC.meta;
export const STUDIO = STUDIO_SPEC.studio;
export const AC_SPEC = STUDIO_SPEC.ac;
export const PAINT_SPEC = STUDIO_SPEC.paint;
export const LIGHTING_SPEC = STUDIO_SPEC.lighting;
export const CEILING_ACOUSTIC_SPEC = STUDIO_SPEC.ceilingAcoustic;
export const WALL_ACOUSTIC_SPEC = STUDIO_SPEC.wallAcoustic;
export const FLOOR_SPEC = STUDIO_SPEC.floor;
