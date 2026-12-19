// Single source of truth ES module for Drum Studio (5.90m x 3.60m x 2.90m).
// Synchronized with studio-spec.json (run `python3 scripts/verify.py --sync-config` after editing studio-spec.json).
// Coordinate system (meters):
//   X: 0.00 (A2 entrance wall) -> 5.90 (A1 rear sealed wall)
//   Y: 0.00 (B1 left long wall) -> 3.60 (B2 right long wall / door hinge side)
//   Z: 0.00 (floor) -> 2.90 (ceiling)

export const STUDIO_SPEC = {
  "meta": {
    "schemaVersion": "2.0.0",
    "baselineCommit": "420ec65",
    "updatedAt": "2026-12-15",
    "designStage": "Stage 1 + Stage 2 Locked (Geometry 4 Modulor + M1 Milanese Architectural Poetics)",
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
      "最終定案維持聲寶時尚系列變頻冷暖 AM-NF50DC / AU-NF50DC（5.0 kW），室內機 91.5 × 32.2 × 24.1 cm。",
      "安裝於 A1 後牆雙封窗接縫水平置中（y = 1.3425 ~ 2.2575 m），頂緣離天花板 15 cm，左右各預留 15 cm 淨空（y = 1.19 ~ 2.41 m）。",
      "機底 z = 2.428 m，低於原始水泥梁底（2.555 m）12.7 cm、低於 5 cm 三面包覆梁底（2.505 m）7.7 cm、高於 A1 封板上緣（2.350 m）7.8 cm。"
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
    "areas": {
      "ceilingAndBeamsSqm": 26.8,
      "solidWallsSqm": 41.2,
      "excludedWoodSqm": 11.4
    }
  },
  "lighting": {
    "standard": "EN 12464-1",
    "trackCount": 3,
    "indirectLedStripRemoved": true,
    "trackZ": 2.86,
    "trackHalfWidthM": 0.016,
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
  "electrical": {
    "panelLocation": "配電箱位於室外，室內採明管配置（實際走管路徑與迴路配置請水電師傅依現場評估建議）",
    "switches": [
      {
        "id": "SW1",
        "wall": "B2",
        "x": 0.2,
        "y": 3.6,
        "z": 1.2,
        "label": "新設三迴路燈光開關",
        "detail": "B2 牆，距 A2 入口牆 20 cm，離地 120 cm",
        "isLegacy": false
      },
      {
        "id": "SW-OLD",
        "wall": "B2",
        "x": 2.95,
        "y": 3.6,
        "z": 1.2,
        "label": "原有舊開關位置（現況）",
        "detail": "B2 牆中段，距 A2 295 cm，離地 120 cm",
        "isLegacy": true
      }
    ],
    "outlets": [
      {
        "id": "P-AC",
        "wall": "A1",
        "x": 5.9,
        "y": 1.29,
        "z": 2.41,
        "voltage": "220V",
        "gangs": "既有冷氣專用插座盒",
        "label": "冷氣 220V 電源（現況）",
        "usage": "A1 聲寶冷氣機左下方（高於下方吸音板上緣 235 cm）",
        "posText": "A1 牆，距 B1 129 cm，離地 241 cm",
        "isExisting": true
      },
      {
        "id": "P1",
        "wall": "A2",
        "x": 0.0,
        "y": 0.6,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P1 前區",
        "usage": "前區樂器與器材（避開 A2-B1 45° 跨角板）",
        "posText": "A2 牆，距 B1 60 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P2",
        "wall": "B1",
        "x": 1.4,
        "y": 0.0,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "四孔雙聯接地",
        "label": "P2 剪輯桌區",
        "usage": "電腦、錄音介面、監聽喇叭",
        "posText": "B1 牆，距 A2 140 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P3",
        "wall": "B1",
        "x": 2.8,
        "y": 0.0,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P3 左中區",
        "usage": "音箱與立燈",
        "posText": "B1 牆，距 A2 280 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P4",
        "wall": "B1",
        "x": 4.6,
        "y": 0.0,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "四孔雙聯接地",
        "label": "P4 後區鼓組",
        "usage": "錄音器材、電鼓、監聽、燈具",
        "posText": "B1 牆，距 A2 460 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P5",
        "wall": "B2",
        "x": 2.7,
        "y": 3.6,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P5 右中區",
        "usage": "沙發區與吉他音箱",
        "posText": "B2 牆，距 A2 270 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P6",
        "wall": "B2",
        "x": 4.5,
        "y": 3.6,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P6 後右區",
        "usage": "PA 監聽、除濕機",
        "posText": "B2 牆，距 A2 450 cm，離地 35 cm",
        "isExisting": false
      }
    ]
  },
  "ceilingAcoustic": {
    "cloudDrop": 0.18,
    "cloudThickness": 0.05,
    "cloudLenX": 1.2,
    "cloudLenY": 0.6,
    "cloudCenterZ": 2.695,
    "cloudBottomZ": 2.67,
    "cloudFabric": "FB-04 淺米白",
    "cloudColor": "#CECAC1",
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
      "segmentsPerSide": 3,
      "panelCount": 9,
      "thickness": 0.05,
      "fabric": "冷霧藍灰",
      "color": "#8FA5AF",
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
      "fabric": "FB-03 花紗暖炭灰",
      "color": "#83817C",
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
    "geometryScheme": "modulor",
    "geometryName": "幾何 4：柯比意《模矩》切分節奏與水泥休止符",
    "paletteScheme": "m1-milan",
    "paletteName": "M1 經典米蘭（Studiopepe）× 泰特 1960",
    "standardGap": 0.075,
    "customGap": 0.05,
    "thickness": 0.05,
    "totalPanelsAllZones": 46,
    "standardPanelCountTotal": 14,
    "standardWallPanelCount": 8,
    "standardCloudPanelCount": 6,
    "a1PanelTopAlignedZ": 2.35,
    "a1CoveragePct": 68.0,
    "a2CoveragePct": 44.4,
    "standardPanels": [
      {
        "id": "W-B1-1",
        "wall": "B1",
        "x": 1.4,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "FB-04 淺米白",
        "color": "#CECAC1"
      },
      {
        "id": "W-B1-2",
        "wall": "B1",
        "x": 2.45,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "鼠尾草灰綠",
        "color": "#A6A28B"
      },
      {
        "id": "W-B1-3",
        "wall": "B1",
        "x": 3.55,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "FB-04 淺米白",
        "color": "#CECAC1"
      },
      {
        "id": "W-B1-4",
        "wall": "B1",
        "x": 4.35,
        "y": 0.0,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "鼠尾草灰綠",
        "color": "#A6A28B"
      },
      {
        "id": "W-B2-1",
        "wall": "B2",
        "x": 1.4,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "FB-04 淺米白",
        "color": "#CECAC1"
      },
      {
        "id": "W-B2-2",
        "wall": "B2",
        "x": 2.45,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "鼠尾草灰綠",
        "color": "#A6A28B"
      },
      {
        "id": "W-B2-3",
        "wall": "B2",
        "x": 3.55,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "FB-04 淺米白",
        "color": "#CECAC1"
      },
      {
        "id": "W-B2-4",
        "wall": "B2",
        "x": 4.35,
        "y": 3.6,
        "z": 1.45,
        "w": 0.6,
        "h": 1.2,
        "fabric": "鼠尾草灰綠",
        "color": "#A6A28B"
      }
    ],
    "customPanels": [
      {
        "id": "A1-01",
        "wall": "A1",
        "yStart": 0.66,
        "yEnd": 1.36,
        "zStart": 1.0,
        "zEnd": 1.54,
        "wCm": 70.0,
        "hCm": 54.0,
        "tone": "D2 暖炭灰",
        "color": "#6B6567"
      },
      {
        "id": "A1-02",
        "wall": "A1",
        "yStart": 0.66,
        "yEnd": 1.36,
        "zStart": 1.54,
        "zEnd": 2.35,
        "wCm": 70.0,
        "hCm": 81.0,
        "tone": "D0 珍珠白",
        "color": "#CFCFD0"
      },
      {
        "id": "A1-03",
        "wall": "A1",
        "yStart": 1.36,
        "yEnd": 2.22,
        "zStart": 0.78,
        "zEnd": 1.66,
        "wCm": 86.0,
        "hCm": 88.0,
        "tone": "D1 暖陶土",
        "color": "#AC7C66"
      },
      {
        "id": "A1-04",
        "wall": "A1",
        "yStart": 1.36,
        "yEnd": 2.22,
        "zStart": 1.66,
        "zEnd": 2.35,
        "wCm": 86.0,
        "hCm": 69.0,
        "tone": "D2 暖炭灰",
        "color": "#6B6567"
      },
      {
        "id": "A1-05",
        "wall": "A1",
        "yStart": 2.22,
        "yEnd": 2.68,
        "zStart": 1.0,
        "zEnd": 1.78,
        "wCm": 46.0,
        "hCm": 78.0,
        "tone": "D0 珍珠白",
        "color": "#CFCFD0"
      },
      {
        "id": "A1-06",
        "wall": "A1",
        "yStart": 2.22,
        "yEnd": 2.68,
        "zStart": 1.78,
        "zEnd": 2.35,
        "wCm": 46.0,
        "hCm": 57.0,
        "tone": "D1 暖陶土",
        "color": "#AC7C66"
      },
      {
        "id": "A1-07",
        "wall": "A1",
        "yStart": 2.68,
        "yEnd": 3.6,
        "zStart": 0.0,
        "zEnd": 0.88,
        "wCm": 92.0,
        "hCm": 88.0,
        "tone": "D0 珍珠白",
        "color": "#CFCFD0"
      },
      {
        "id": "A1-08",
        "wall": "A1",
        "yStart": 2.68,
        "yEnd": 3.6,
        "zStart": 0.88,
        "zEnd": 1.45,
        "wCm": 92.0,
        "hCm": 57.0,
        "tone": "D2 暖炭灰",
        "color": "#6B6567"
      },
      {
        "id": "A1-09",
        "wall": "A1",
        "yStart": 2.68,
        "yEnd": 3.6,
        "zStart": 1.45,
        "zEnd": 2.35,
        "wCm": 92.0,
        "hCm": 90.0,
        "tone": "D1 暖陶土",
        "color": "#AC7C66"
      },
      {
        "id": "A2-01",
        "wall": "A2",
        "yStart": 0.86,
        "yEnd": 1.48,
        "zStart": 0.92,
        "zEnd": 1.64,
        "wCm": 62.0,
        "hCm": 72.0,
        "tone": "D0 珍珠白",
        "color": "#CFCFD0"
      },
      {
        "id": "A2-02",
        "wall": "A2",
        "yStart": 0.86,
        "yEnd": 1.48,
        "zStart": 1.64,
        "zEnd": 2.065,
        "wCm": 62.0,
        "hCm": 42.5,
        "tone": "D2 暖炭灰",
        "color": "#6B6567"
      },
      {
        "id": "A2-03",
        "wall": "A2",
        "yStart": 1.48,
        "yEnd": 2.22,
        "zStart": 0.64,
        "zEnd": 1.5,
        "wCm": 74.0,
        "hCm": 86.0,
        "tone": "D1 暖陶土",
        "color": "#AC7C66"
      },
      {
        "id": "A2-04",
        "wall": "A2",
        "yStart": 1.48,
        "yEnd": 2.22,
        "zStart": 1.5,
        "zEnd": 2.065,
        "wCm": 74.0,
        "hCm": 56.5,
        "tone": "D0 珍珠白",
        "color": "#CFCFD0"
      },
      {
        "id": "A2-05",
        "wall": "A2",
        "yStart": 2.22,
        "yEnd": 2.7,
        "zStart": 0.94,
        "zEnd": 2.065,
        "wCm": 48.0,
        "hCm": 112.5,
        "tone": "D2 暖炭灰",
        "color": "#6B6567"
      },
      {
        "id": "A2-06",
        "wall": "A2",
        "yStart": 0.86,
        "yEnd": 1.86,
        "zStart": 2.065,
        "zEnd": 2.555,
        "wCm": 100.0,
        "hCm": 49.0,
        "tone": "D1 暖陶土",
        "color": "#AC7C66"
      },
      {
        "id": "A2-07",
        "wall": "A2",
        "yStart": 1.86,
        "yEnd": 2.6,
        "zStart": 2.065,
        "zEnd": 2.555,
        "wCm": 74.0,
        "hCm": 49.0,
        "tone": "D2 暖炭灰",
        "color": "#6B6567"
      },
      {
        "id": "A2-08",
        "wall": "A2",
        "yStart": 2.6,
        "yEnd": 3.55,
        "zStart": 2.065,
        "zEnd": 2.555,
        "wCm": 95.0,
        "hCm": 49.0,
        "tone": "D0 珍珠白",
        "color": "#CFCFD0"
      }
    ],
    "cornerTraps": [
      {
        "id": "BT-A2-B1-L",
        "corner": "A2-B1",
        "mode": "straddle45",
        "w": 0.6,
        "h": 1.2,
        "thickness": 0.1,
        "zCenter": 0.6,
        "fabric": "FB-03 花紗暖炭灰",
        "color": "#83817C"
      },
      {
        "id": "BT-A2-B1-U",
        "corner": "A2-B1",
        "mode": "straddle45",
        "w": 0.6,
        "h": 1.2,
        "thickness": 0.1,
        "zCenter": 1.8,
        "fabric": "FB-03 花紗暖炭灰",
        "color": "#83817C"
      },
      {
        "id": "BT-A1-B1-L",
        "corner": "A1-B1",
        "mode": "straddle45",
        "w": 0.6,
        "h": 1.2,
        "thickness": 0.1,
        "zCenter": 0.6,
        "fabric": "FB-03 花紗暖炭灰",
        "color": "#83817C"
      },
      {
        "id": "BT-A1-B1-U",
        "corner": "A1-B1",
        "mode": "straddle45",
        "w": 0.6,
        "h": 1.2,
        "thickness": 0.1,
        "zCenter": 1.8,
        "fabric": "FB-03 花紗暖炭灰",
        "color": "#83817C"
      }
    ],
    "notes": [
      "全室共 46 片吸音板（A 區側牆 8 ＋ B 區天花雲 6 ＋ C 區 10 cm 45° 跨角 6 ＋ D 區幾何 4 封板 17 ＋ E 區橫梁三面 9）。",
      "D 區 A1／A2 封板統一離牆 5 cm 空氣層，上緣切齊 z = 2.350 m（A1）與梁底 z = 2.555 m（A2），嚴格符合自然水泥牆留白規範。",
      "C 區 45° 跨角低音陷阱採 10 cm 開放式背框（內填雙層 5 cm 60K 岩棉、背面僅封透氣防塵不織布）。"
    ]
  },
  "floor": {
    "model": "508 原木茶白",
    "type": "SPC 卡扣地板",
    "plankSizeMm": [
      1222,
      185,
      5
    ],
    "color": "#CEC0A2",
    "grainColor": "#BFAE8F",
    "direction": "長向（沿 590.0 cm 縱深方向，A2 至 A1 錯縫鋪設）",
    "netAreaSqm": 21.24,
    "netAreaPing": 6.42,
    "recommendedOrderPcs": "101–104 片"
  },
  "furnitureAndRug": {
    "style": "米蘭建築詩學（Studiopepe）",
    "ikeaDirection": {
      "b2Sofa": "LANDSKRONA 金棕色皮革小雙人沙發（金屬腳）",
      "b2Table": "STOCKHOLM 2025 玻璃原木圓茶几",
      "b1Desk": "MITTZON 淺橡木白框剪輯工作桌",
      "a1Cabinet": "EKET 模組收納櫃（白＋鼠尾草灰綠）"
    },
    "drumRugStatus": "deferred"
  }
};

export const META = STUDIO_SPEC.meta;
export const STUDIO = STUDIO_SPEC.studio;
export const AC_SPEC = STUDIO_SPEC.ac;
export const PAINT_SPEC = STUDIO_SPEC.paint;
export const LIGHTING_SPEC = STUDIO_SPEC.lighting;
export const ELECTRICAL_SPEC = STUDIO_SPEC.electrical;
export const CEILING_ACOUSTIC_SPEC = STUDIO_SPEC.ceilingAcoustic;
export const WALL_ACOUSTIC_SPEC = STUDIO_SPEC.wallAcoustic;
export const FLOOR_SPEC = STUDIO_SPEC.floor;
