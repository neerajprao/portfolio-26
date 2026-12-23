// Every claim below was checked against the project's code (not its README).
// Source files are noted next to each claim so they can be re-checked.

export type VideoMedia = {
  kind: "video";
  src: string;
  poster: string;
  width: number;
  height: number;
  caption: string;
};

export type ImageMedia = {
  kind: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type DiagramMedia = {
  kind: "diagram";
  label: string;
  steps: { title: string; detail: string }[];
  caption: string;
};

export type Media = VideoMedia | ImageMedia | DiagramMedia;

export type Project = {
  id: string;
  title: string;
  badge?: string;
  problem: string;
  built: string;
  // Omitted when the repo has no verifiable result yet (see TODOs).
  result?: { headline: string; note?: string };
  stack: string[];
  repo: string;
  media: Media[];
};

export const projects: Project[] = [
  {
    id: "fire-suppression",
    title: "Fire Suppression System",
    badge: "Hardware",
    problem:
      "Spot a fire in a webcam feed and aim a water nozzle at it without anyone steering.",
    // code/fire_tracking.py: torch.hub custom YOLOv5 weights, 640x480 frames,
    // offset from centre -> pan/tilt angles -> "X,Y,pump" over serial at 9600 baud.
    // code/fireuno.ino: two servos on pins 9/10, pump relay on pin 7.
    built:
      "A Python loop runs custom YOLOv5s weights on 640×480 webcam frames, measures how far the fire is from the image centre, and sends pan and tilt angles to an Arduino over serial. The Arduino moves two servos and switches the pump relay.",
    // PUMP_ACTIVATION_THRESHOLD_PIXELS = 50 in fire_tracking.py.
    // Both demo videos in media/ test it with fire images on a phone screen.
    result: {
      headline:
        "The pump switches on only when the fire is within 50 px of the frame centre.",
      note: "Shown in both demo videos, tested with fire images on a phone screen.",
    },
    stack: ["YOLOv5", "PyTorch", "OpenCV", "PySerial", "Arduino (C++)", "Servos + relay"],
    repo: "https://github.com/neerajprao/Fire-Suppression-System",
    media: [
      {
        kind: "video",
        src: "/projects/fire-hardware.mp4",
        poster: "/projects/fire-hardware-poster.webp",
        width: 720,
        height: 476,
        caption: "Hardware demo: the pan-tilt mount follows the target and the pump fires.",
      },
      {
        kind: "video",
        src: "/projects/fire-detection.mp4",
        poster: "/projects/fire-detection-poster.webp",
        width: 720,
        height: 502,
        caption: "Camera view: YOLOv5 box, offset from centre, servo angles and pump state.",
      },
    ],
  },
  {
    id: "autonomous-drone",
    title: "Autonomous Drone",
    badge: "Simulation only",
    problem:
      "Map an area and pick out targets without GPS, using only the drone's own camera data.",
    // src/atrd_description: URDF with RGB, depth and IMU sensors; slam.launch.py runs
    // rtabmap_odom/rgbd_odometry + rtabmap_slam/rtabmap (RGB-D, no IMU input).
    // src/atrd_vision: yolo_detector.py (3 classes, conf 0.6), fusion_node.py (point
    // cloud -> RViz markers), waypoint_navigator.py (sets the model pose in Gazebo).
    built:
      "A ROS 2 Humble workspace in Gazebo: a quadrotor model with RGB, depth and IMU sensors, RTAB-Map RGB-D SLAM, a YOLOv8 node for three classes (soldier, gun, jeep), and a fusion node that places detections as 3D markers using the depth point cloud. A scripted waypoint patrol moves the drone through the world. It runs in simulation only and has not flown on hardware.",
    // TODO(neeraj): no verifiable result in the repo yet (no map output, metrics or
    // recording; the committed TF trees show no map/odom frames). Add one, e.g. a
    // screenshot of the RTAB-Map cloud or detection precision on a test world.
    // TODO(neeraj): no demo video exists yet. Record the Gazebo + RViz2 run and add it
    // here as a VideoMedia entry in place of the diagram.
    stack: ["ROS 2 Humble", "Gazebo", "RTAB-Map", "YOLOv8", "OpenCV", "RViz2", "Python"],
    repo: "https://github.com/neerajprao/atrd_ws",
    media: [
      {
        kind: "diagram",
        label: "Drone simulation pipeline",
        steps: [
          { title: "Gazebo world", detail: "Quadrotor with RGB, depth and IMU sensors" },
          { title: "RTAB-Map", detail: "RGB-D odometry and 3D map" },
          { title: "YOLOv8 node", detail: "Soldier, gun and jeep detection" },
          { title: "Fusion node", detail: "Depth → 3D markers in RViz2" },
        ],
        caption: "Pipeline as wired in the launch files and ROS 2 nodes. Demo video coming.",
      },
    ],
  },
  {
    id: "churn-prediction",
    title: "Churn Prediction Benchmark",
    badge: "ML",
    problem:
      "Predict which bank customers will leave, and test whether tabular deep learning beats gradient boosting on this data.",
    // notebooks/bank-churn/bank-churn.ipynb: 165,034 rows, train_test_split(0.2),
    // fit + predict timed with time.time(). Results in results/BankChurn_Eval_Results.xlsx.
    built:
      "Trained and compared 8 models (Random Forest, XGBoost, LightGBM, CatBoost, TabNet, TabTransformer, SAINT, NODE) on 165,034 customer records with an 80/20 split, plus a Flask demo app that compares the models' predictions for one customer.",
    // xlsx: LightGBM acc 0.868422, time 0.514 s; SAINT acc 0.861151, time 1090.98 s.
    result: {
      headline: "LightGBM: 86.8% accuracy in 0.5 s. SAINT: 86.1% in 1,091 s.",
      note: "Execution time in seconds (training + test prediction), from the results sheet.",
    },
    stack: ["Python", "scikit-learn", "LightGBM", "XGBoost", "CatBoost", "PyTorch", "TabNet", "Flask"],
    repo: "https://github.com/neerajprao/Churn_Prediction",
    media: [
      {
        kind: "image",
        src: "/projects/churn-consensus.webp",
        alt: "ChurnPredict web app showing a prediction card for each of eight models and a consensus of STAY at 75 percent, 6 of 8 models.",
        width: 1600,
        height: 791,
        caption: "Demo app: per-model predictions and a majority vote.",
      },
    ],
  },
  {
    id: "iot-inventory",
    title: "IoT Inventory Monitor",
    badge: "IoT",
    problem:
      "Know when stock runs low or a storeroom gets too hot or humid, without checking shelves by hand.",
    // esp32_example/esp32_example.ino: HX711 load cell, DHT11, MQ2, HTTP POST to Flask.
    // app.py: /api/iot/weight, /api/iot/sensor_data, Twilio SMS for low stock,
    // temperature > 35 °C and humidity > 80 % (gas SMS is commented out).
    // database_setup.py: SQLite. templates/trends.html: Chart.js.
    // ml/train.ipynb: scikit-learn RandomForestRegressor for a price multiplier,
    // clipped to 0.85-1.15. (No CatBoost in the code, only in ml/requirements.txt.)
    built:
      "An ESP32 reads a load cell, a DHT11 and an MQ2 gas sensor and posts the readings to a Flask API. Flask stores slots and history in SQLite, draws trends with Chart.js, and sends Twilio SMS alerts. A random-forest model suggests a price change for each product, capped at ±15%.",
    result: {
      headline:
        "Sends an SMS when stock falls below a slot's threshold, or temperature passes 35 °C or humidity 80%.",
    },
    stack: ["ESP32", "Arduino (C++)", "Flask", "SQLite", "Twilio", "Chart.js", "scikit-learn"],
    repo: "https://github.com/neerajprao/Smart-inventory-management-with-dynamic-pricing",
    // TODO(neeraj): the repo has no screenshot or photo (report.pdf has none either).
    // Add a dashboard screenshot or a photo of the ESP32 setup to replace the diagram.
    media: [
      {
        kind: "diagram",
        label: "IoT inventory data flow",
        steps: [
          { title: "ESP32", detail: "HX711 load cell, DHT11, MQ2" },
          { title: "Flask API", detail: "Weight and sensor endpoints" },
          { title: "SQLite", detail: "Slots, users, stock history" },
          { title: "Alerts + dashboard", detail: "Twilio SMS, Chart.js trends" },
        ],
        caption: "Data flow as implemented in the firmware and app.py.",
      },
    ],
  },
];
