// Single authored motion set; strike profiles preserved, bilateral gait requalified by the exported skin audit.
export const SAMURAI_QUALIFIED_MOTION=[
  {
    "name": "SamuraiIdle",
    "scale": 1,
    "tracks": {
      "Spine1": 1,
      "Head": 1
    },
    "variant": null,
    "selectedProfile": {
      "name": "SamuraiIdle",
      "duration": 2.6,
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
            0.035,
            0,
            -0.035,
            0
          ]
        }
      ]
    }
  },
  {
    "name": "SamuraiWalk",
    "scale": 1,
    "tracks": {
      "LeftUpLeg": 1,
      "RightUpLeg": 1,
      "LeftLeg": 1,
      "RightLeg": 1,
      "LeftArm": 1,
      "Spine1": 1
    },
    "variant": null,
    "selectedProfile": {
      "name": "SamuraiWalk",
      "duration": 1.15,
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
            0.2,
            0,
            -0.2,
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
            -0.2,
            0,
            0.2,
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
            0.075,
            0,
            0.015,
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
            0.015,
            0,
            0.075,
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
        }
      ]
    }
  },
  {
    "name": "SamuraiRun",
    "scale": 1,
    "tracks": {
      "LeftUpLeg": 1,
      "RightUpLeg": 1,
      "LeftLeg": 1,
      "RightLeg": 1,
      "LeftArm": 1,
      "Spine1": 1,
      "RightHand": 1
    },
    "variant": null,
    "selectedProfile": {
      "name": "SamuraiRun",
      "duration": 0.79,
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
            0.31,
            0,
            -0.31,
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
            -0.31,
            0,
            0.31,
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
            0.115,
            0,
            0.023000000000000003,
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
            0.023000000000000003,
            0,
            0.115,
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
            0,
            -0.07,
            0,
            -0.07,
            0
          ]
        }
      ]
    }
  },
  {
    "name": "SamuraiSlash",
    "scale": 0.0625,
    "tracks": {
      "Hips": 1,
      "Spine1": 0.65,
      "RightArm": 0.0625,
      "RightForeArm": 0.0625,
      "RightHand": 0.5,
      "LeftArm": 0.65
    },
    "variant": null,
    "selectedProfile": {
      "name": "SamuraiSlash",
      "duration": 1.05,
      "times": [
        0,
        0.28,
        0.53,
        0.8,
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
            -0.23,
            0.42,
            0.1,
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
            -0.078,
            0.156,
            0.045500000000000006,
            0
          ]
        },
        {
          "joint": "RightArm",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            -0.0125,
            0.025,
            0.00625,
            0
          ]
        },
        {
          "joint": "RightForeArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.0075,
            0.0125,
            0.003125,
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
            0,
            -0.09,
            0.16,
            0.035,
            0
          ]
        },
        {
          "joint": "LeftArm",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            0.039,
            -0.078,
            0,
            0
          ]
        }
      ]
    }
  },
  {
    "name": "SamuraiHeavy",
    "scale": 0.25,
    "tracks": {
      "Hips": 0.25,
      "Spine1": 0.25,
      "RightArm": 0.25,
      "RightForeArm": 0.25,
      "RightHand": 1,
      "LeftArm": 0.25
    },
    "variant": {
      "forwardPitch": 0.025,
      "bladePlaneTilt": 0,
      "baseGain": 1
    },
    "selectedProfile": {
      "name": "SamuraiHeavy",
      "duration": 1.5,
      "times": [
        0,
        0.34,
        0.62,
        0.85,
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
            -0.23,
            0.42,
            0.1,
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
            -0.078,
            0.156,
            0.045500000000000006,
            0
          ]
        },
        {
          "joint": "RightArm",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            -0.0125,
            0.025,
            0.00625,
            0
          ]
        },
        {
          "joint": "RightForeArm",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.0075,
            0.0125,
            0.003125,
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
            0,
            -0.09,
            0.16,
            0.035,
            0
          ]
        },
        {
          "joint": "LeftArm",
          "axis": [
            0,
            1,
            0
          ],
          "angles": [
            0,
            0.039,
            -0.078,
            0,
            0
          ]
        },
        {
          "joint": "Spine2",
          "axis": [
            1,
            0,
            0
          ],
          "angles": [
            0,
            -0.013750000000000002,
            0.025,
            0.0075,
            0
          ]
        }
      ]
    }
  },
  {
    "name": "SamuraiHit",
    "scale": 1,
    "tracks": {
      "Spine1": 1,
      "Head": 1,
      "LeftArm": 1
    },
    "variant": null,
    "selectedProfile": {
      "name": "SamuraiHit",
      "duration": 0.55,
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
            -0.13,
            0.04,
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
            -0.08,
            0.03,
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
            0.06,
            0.02,
            0,
            0
          ]
        }
      ]
    }
  }
,
 // A rally lifts the free arm and chest while the polearm stays planted in
 // the right-hand grip. The full turn is authored on the root, not a fake hit.
 {name:'SamuraiCry',scale:1,tracks:{},variant:null,selectedProfile:{
  name:'SamuraiCry',duration:1.1,times:[0,.23,.48,.70,1],tracks:[
   {joint:'Spine1',axis:[1,0,0],angles:[0,.035,-.09,-.04,0]},
   {joint:'Head',axis:[1,0,0],angles:[0,.025,-.12,-.045,0]},
   {joint:'LeftArm',axis:[0,0,1],angles:[0,.04,.145,.085,0]},
   {joint:'LeftForeArm',axis:[0,0,1],angles:[0,.03,.12,.07,0]},
   {joint:'LeftHand',axis:[0,0,1],angles:[0,.01,.045,.025,0]}
  ]}},
 {name:'SamuraiSpin',scale:1,tracks:{},variant:null,selectedProfile:{
  name:'SamuraiSpin',duration:1.30,times:[0,.12,.25,.39,.52,.66,.80,.91,1],tracks:[
   {joint:'Hips',axis:[0,1,0],angles:[0,-.20,.28,1.50,Math.PI,4.65,5.83,6.25,2*Math.PI]},
   {joint:'RightHand',axis:[0,0,1],angles:[0,-.025,-.05,-.075,-.085,-.075,-.05,-.025,0]},
   {joint:'RightForeArm',axis:[1,0,0],angles:[0,.015,.025,.035,.045,.035,.025,.015,0]},
   {joint:'LeftUpLeg',axis:[1,0,0],angles:[0,.07,.12,-.06,-.12,.05,.08,.035,0]},
   {joint:'RightUpLeg',axis:[1,0,0],angles:[0,-.07,-.12,.06,.12,-.05,-.08,-.035,0]},
   {joint:'LeftLeg',axis:[1,0,0],angles:[0,.025,.045,.02,.05,.02,.035,.02,0]},
   {joint:'RightLeg',axis:[1,0,0],angles:[0,.025,.035,.05,.02,.035,.02,.02,0]}
  ]}}
];
