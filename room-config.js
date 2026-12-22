// Single source of truth ES module for Drum Studio (5.90m x 3.60m x 2.90m).
// Synchronized with studio-spec.json (run `python3 scripts/verify.py --sync-config` after editing studio-spec.json).
// Coordinate system (meters):
//   X: 0.00 (A2 entrance wall) -> 5.90 (A1 rear sealed wall)
//   Y: 0.00 (B1 left long wall) -> 3.60 (B2 right long wall / door hinge side)
//   Z: 0.00 (floor) -> 2.90 (ceiling)

export const STUDIO_SPEC = {
  "meta": {
    "schemaVersion": "3.0.0",
    "baselineCommit": "fdc719e",
    "updatedAt": "2026-12-23",
    "designStage": "NYC Teaching Studio (@jmudrums Palette) + Theoretical 10cm Phased Acoustics + Single-Circuit Track Lighting Locked",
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
    "circuitCount": 1,
    "colorTempK": 4000,
    "finish": "霧面黑明裝軌道＋黑殼防眩燈具",
    "indirectLedStripRemoved": true,
    "trackZ": 2.86,
    "trackHalfWidthM": 0.016,
    "mainTracks": [
      {
        "id": "T1",
        "name": "主左長軌（單迴路一鍵全開，離吸音雲 23 cm 零切光）",
        "y": 0.65,
        "xStart": 0.5,
        "xEnd": 4.55,
        "lengthM": 4.05,
        "nominalStopX": 4.5,
        "circuits": [
          "C1"
        ]
      },
      {
        "id": "T2",
        "name": "主右長軌（單迴路一鍵全開，離吸音雲 23 cm 零切光）",
        "y": 2.95,
        "xStart": 0.5,
        "xEnd": 4.55,
        "lengthM": 4.05,
        "nominalStopX": 4.5,
        "circuits": [
          "C1"
        ]
      }
    ],
    "recessTrack": {
      "id": "T3",
      "name": "A1 梁後凹槽短軌（單迴路，2 盞斜照鼓手與老師機櫃）",
      "x": 5.2,
      "yStart": 0.6,
      "yEnd": 3.0,
      "lengthM": 2.4,
      "spotYs": [
        1.1,
        2.65
      ],
      "circuits": [
        "C1"
      ]
    },
    "circuits": {
      "C1": {
        "name": "單迴路主照明（4000K，UGR ≤ 19，Ra ≥ 90，約 214 W）",
        "fixtureLengthM": 1.0,
        "centersX": [
          1.3,
          3.2
        ],
        "centersY": [
          0.65,
          2.95
        ]
      },
      "C2": {
        "name": "主軌 COB 重點射燈（併入單迴路，36° 交叉投射）",
        "centersX": [
          2.25,
          4.25
        ],
        "centersY": [
          0.65,
          2.95
        ]
      },
      "C3": {
        "name": "A1 梁後短軌射燈（併入單迴路，避讓冷氣）",
        "x": 5.2,
        "centersY": [
          1.1,
          2.65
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
        "label": "單迴路傳統主開關",
        "detail": "B2 牆，距 A2 入口牆 20 cm，離地 120 cm（一鍵全開 T1+T2+T3）",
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
        "label": "P1 前段休息角",
        "usage": "前段暖光落地立燈與沙發左側備課充電（避開 A2-B1 45° 跨角板 42.4 cm）",
        "posText": "A2 牆，距 B1 60 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P2",
        "wall": "B1",
        "x": 2.44,
        "y": 0.0,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P2 左中空檔",
        "usage": "沙發右扶手與 IKEA BROR 高櫃之間淨空處（RÅSKOG 手推車旁、備課筆電）",
        "posText": "B1 牆，距 A2 244 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P3",
        "wall": "B1",
        "x": 4.6,
        "y": 0.0,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P3 後左區（搭寬間距排插）",
        "usage": "後段暖光立燈、除濕機、未來左 PA 監聽（外接寬間距防突波排插）",
        "posText": "B1 牆，距 A2 460 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P4",
        "wall": "B2",
        "x": 2.7,
        "y": 3.6,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P4 右中走廊備用",
        "usage": "B2 中段淨空走廊備用（音箱、電扇、吸塵器或臨時燈具）",
        "posText": "B2 牆，距 A2 270 cm，離地 35 cm",
        "isExisting": false
      },
      {
        "id": "P5",
        "wall": "B2",
        "x": 4.55,
        "y": 3.6,
        "z": 0.35,
        "voltage": "110V",
        "gangs": "雙孔接地",
        "label": "P5 後右機櫃區（搭寬間距排插）",
        "usage": "老師固定音訊機櫃（混音器、筆電、耳機分接器）、未來右 PA 監聽（外接寬間距防突波排插）",
        "posText": "B2 牆，距 A2 455 cm，離地 35 cm",
        "isExisting": false
      }
    ]
  },
  "ceilingAcoustic": {
    "cloudDrop": 0.1,
    "cloudThickness": 0.1,
    "cloudLenX": 1.2,
    "cloudLenY": 0.6,
    "cloudCenterZ": 2.75,
    "cloudBottomZ": 2.7,
    "cloudFabric": "米灰（@jmudrums 低對比中性）",
    "cloudColor": "#DAD5CC",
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
      "airGap": 0.0,
      "fabric": "霧藍灰（融入 N206-6 橫梁）",
      "color": "#7F98A4",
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
      "fabric": "深炭灰",
      "color": "#41464E",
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
    "geometryName": "幾何 4：柯比意《模矩》不規則封板切分（隱藏門窗封板）",
    "paletteScheme": "jmudrums-nyc",
    "paletteName": "@jmudrums 紐約教學鼓房低對比中性灰階",
    "standardGap": 0.05,
    "customGap": 0.05,
    "thickness": 0.1,
    "totalPanelsAllZones": 46,
    "phasedInstallation": {
      "stage1CorePanels": 38,
      "stage1Zones": [
        "B",
        "C",
        "D",
        "E"
      ],
      "stage2SidePanels": 8,
      "stage2Zones": [
        "A"
      ],
      "stage3Note": "第一階段 38 片完工進鼓實測後，再分批（4+4）補掛 A 區側牆標準板（B1 BROR 高櫃處可省 1 片）；59 Hz 單點駐波待日後實測再決定是否追加調諧陷阱。"
    },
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
    "style": "@jmudrums 紐約實際教學鼓房風格",
    "drumZone": {
      "centerY": 1.8,
      "rugSizeCm": [
        240,
        180
      ],
      "rugStyle": "復古酒紅／靛藍／米金波斯花紋大地毯",
      "monitoringCurrent": "雙人耳機監聽（機櫃 4 軌耳機分接器 ＋ 大鼓上緣夾式麥克風 XLR 進混音器）",
      "futurePASymmetricCoords": [
        [
          3.55,
          0.9
        ],
        [
          3.55,
          2.7
        ]
      ],
      "spareCymbalsZone": "A1 右後方（y = 2.40–3.45 m，10 片 14–21 吋靠牆立放，完全避開冷氣 y = 1.34–2.26 m 正下方）"
    },
    "teachingAndStorage": {
      "fixedAudioConsole": "B2 後段薄型固定音訊機櫃（56×35×88 cm，x=5.18, y=3.40；混音器＋筆電＋手機＋耳機分接器＋鼓鎖工具盒）",
      "b1HighRack": "IKEA BROR 重型層架組（85×55×190 cm，B1 x=2.74–3.59 m；6 顆小鼓分 3 層 ＋ 底層 22\"–14\" 鼓皮與盒裝耳機 ＋ 頂層 10 打鼓棒與 5 個 12\" 打點板盒）",
      "b1LowRack": "IKEA BROR 同系列矮櫃（85×40×76 cm，B1 x=3.64–4.49 m，低於上方吸音板下緣 85 cm；36–40 本國外大開本軟皮教材左右平放兩疊 ＋ 12\" 教學打點板）",
      "rollingCart": "IKEA RÅSKOG 三層手推車（45×35×78 cm，內籃 38×28 cm，x=2.52, y=0.52；放教材、6\" 小打點板、鼓鎖、調音器）",
      "whiteboard": "台灣標準 3×4 尺橫式附輪磁吸白板（120×90 cm，x=2.68, y=1.75，不擋 B2 90 cm 走廊）"
    },
    "flexibleLounge1To5": {
      "sofa": "緊湊型雙人沙發（155×82×76 cm，B1 x=0.70–2.25 m，椅背低於 85 cm）",
      "accentChair": "焦糖橘單人沙發椅（68×68 cm，A2 左前 x=0.72, y=1.75，斜向圍成 L 形）",
      "stools": "可堆疊實木圓凳 ×2（IKEA KYRRE 風格，平常疊放當邊桌、聚會展開成 3–5 人座）",
      "floorLamps": "免裝牆插電暖光落地立燈 ×2（2700–3000K，分別接 P1 與 P3）"
    }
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
