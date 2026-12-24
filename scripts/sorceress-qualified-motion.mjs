// Single motion set; locomotion carries the staff slightly outward to clear the robe.
export const SORCERESS_QUALIFIED_MOTION=[
  {
    "name": "SorceressIdle",
    "scale": 1,
    "selectedProfile": {
      "name": "SorceressIdle",
      "duration": 2.8,
      "tracks": [
        {
          "joint": "Spine1",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.025,
            0,
            -0.025,
            0
          ]
        },
        {
          "joint": "Head",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            0.04,
            0,
            -0.04,
            0
          ]
        },
        {
          "joint": "LeftForeArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.025,
            0,
            -0.025,
            0
          ]
        }
      ]
    },
    "castRatio": null,
    "gaitRatio": null,
    "trackScales": [
      1,
      1,
      1
    ]
  },
  {
    "name": "SorceressWalk",
    "scale": 1,
    "selectedProfile": {
      "name": "SorceressWalk",
      "duration": 1.25,
      "tracks": [
        {
          "joint": "LeftUpLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.18,
            0,
            -0.18,
            0
          ]
        },
        {
          "joint": "RightUpLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.18,
            0,
            0.18,
            0
          ]
        },
        {
          "joint": "LeftLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.065,
            0,
            0.013000000000000001,
            0
          ]
        },
        {
          "joint": "RightLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.013000000000000001,
            0,
            0.065,
            0
          ]
        },
        {
          "joint": "LeftArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.035,
            0,
            0.035,
            0
          ]
        },
        {
          "joint": "Spine1",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            0.025,
            0,
            -0.025,
            0
          ]
        },
        {
          "joint": "RightHand",
          "axis": [
            0,
            0,
            1
          ],
          "angles": [
            -0.035,
            -0.055,
            -0.035,
            -0.055,
            -0.035
          ]
        }
      ]
    },
    "castRatio": null,
    "gaitRatio": null,
    "trackScales": [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  {
    "name": "SorceressRun",
    "scale": 1,
    "selectedProfile": {
      "name": "SorceressRun",
      "duration": 0.86,
      "tracks": [
        {
          "joint": "LeftUpLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.24,
            0,
            -0.24,
            0
          ]
        },
        {
          "joint": "RightUpLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.24,
            0,
            0.24,
            0
          ]
        },
        {
          "joint": "LeftLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.085,
            0,
            0.017,
            0
          ]
        },
        {
          "joint": "RightLeg",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.017,
            0,
            0.085,
            0
          ]
        },
        {
          "joint": "LeftArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.035,
            0,
            0.035,
            0
          ]
        },
        {
          "joint": "Spine1",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            0.025,
            0,
            0.025,
            0
          ]
        },
        {
          "joint": "RightHand",
          "axis": [
            0,
            0,
            1
          ],
          "angles": [
            -0.06,
            -0.085,
            -0.06,
            -0.085,
            -0.06
          ]
        }
      ]
    },
    "castRatio": null,
    "gaitRatio": null,
    "trackScales": [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  {
    "name": "SorceressCast",
    "scale": 1,
    "selectedProfile": {
      "name": "SorceressCast",
      "duration": 1.22,
      "times": [
        0,
        0.24,
        0.56,
        0.82,
        1
      ],
      "tracks": [
        {
          "joint": "Hips",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            -0.1,
            0.21,
            0.055,
            0
          ]
        },
        {
          "joint": "Spine1",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            -0.07,
            0.12,
            0.03,
            0
          ]
        },
        {
          "joint": "LeftArm",
          "axis": [
            0,
            0,
            1
          ],
          "angles": [
            0,
            0.16,
            0.36,
            0.09,
            0
          ]
        },
        {
          "joint": "LeftForeArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.2,
            -0.35,
            -0.09,
            0
          ]
        },
        {
          "joint": "LeftHand",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            0.08,
            0.18,
            0.04,
            0
          ]
        },
        {
          "joint": "RightArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.04,
            0.08,
            0.02,
            0
          ]
        },
        {
          "joint": "Head",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.03,
            0.04,
            0.01,
            0
          ]
        }
      ]
    },
    "castRatio": 0.16036677738248392,
    "gaitRatio": null,
    "trackScales": [
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ]
  },
  {
    "name": "SorceressCastLong",
    "scale": 1,
    "selectedProfile": {
      "name": "SorceressCastLong",
      "duration": 2.15,
      "times": [
        0,
        0.3,
        0.65,
        0.87,
        1
      ],
      "tracks": [
        {
          "joint": "Hips",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            0.1,
            -0.19,
            -0.045,
            0
          ]
        },
        {
          "joint": "Spine1",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.024,
            0.052000000000000005,
            0.010000000000000002,
            0
          ]
        },
        {
          "joint": "LeftArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.16,
            -0.37,
            -0.1,
            0
          ]
        },
        {
          "joint": "LeftForeArm",
          "axis": [
            0,
            0,
            1
          ],
          "angles": [
            0,
            0.16,
            0.29,
            0.08,
            0
          ]
        },
        {
          "joint": "LeftHand",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            -0.07,
            -0.2,
            -0.03,
            0
          ]
        },
        {
          "joint": "RightArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.028000000000000004,
            -0.048,
            0.012,
            0
          ]
        },
        {
          "joint": "Head",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            0.016,
            -0.020000000000000004,
            -0.008,
            0
          ]
        }
      ]
    },
    "castRatio": 0.09956999041722811,
    "gaitRatio": null,
    "trackScales": [
      1,
      0.4,
      1,
      1,
      1,
      0.4,
      0.4
    ]
  },
  {
    "name": "SorceressHit",
    "scale": 0.4,
    "selectedProfile": {
      "name": "SorceressHit",
      "duration": 0.54,
      "tracks": [
        {
          "joint": "Spine1",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.052000000000000005,
            0.016,
            0,
            0
          ]
        },
        {
          "joint": "Head",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.028000000000000004,
            0.012,
            0,
            0
          ]
        },
        {
          "joint": "LeftArm",
          "axis": [
            0,
            0,
            1
          ],
          "angles": [
            0,
            0.026000000000000002,
            0.008,
            0,
            0
          ]
        }
      ]
    },
    "castRatio": null,
    "gaitRatio": null,
    "trackScales": [
      0.4,
      0.4,
      0.4
    ]
  }
];
