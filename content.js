// 日常更新只需编辑这里。复制 news 中的一项即可新增动态，最新的放在最前。
window.SITE_CONTENT = {
  "profile": {
    "name": "Guoyu Li",
    "chineseName": "李国玉",
    "initials": "GL",
    "role": "Undergraduate in Artificial Intelligence",
    "school": "Beijing University of Posts and Telecommunications",
    "email": "2119772797@qq.com",
    "github": "https://github.com/Li-Guoyu-BUPT",
    "location": "Beijing, China",
    "photo": ""
  },
  "headings": {
    "about": "About Me",
    "news": "News",
    "research": "Research Interests",
    "experience": "Selected Research",
    "honors": "Selected Honors"
  },
  "about": [
    "I study Artificial Intelligence at Beijing University of Posts and Telecommunications (BUPT). My research in 3D computer vision focuses on estimating depth from fisheye images and tracking objects in point clouds.",
    "I’m interested in how a model can recover the shape and motion of a scene when the camera distorts its geometry or a sensor captures only a few points on an object."
  ],
  "contactText": "I welcome questions about my research.",
  "news": [
    {
      "date": "Current",
      "title": "",
      "body": "I’m developing a depth estimation model for fisheye cameras."
    }
  ],
  "interests": [
    {
      "title": "Fisheye geometry",
      "body": "How does the projection of a wide field of view affect depth estimates near the image boundary?"
    },
    {
      "title": "Point cloud tracking",
      "body": "How can observations from earlier frames help track a partially occluded object?"
    }
  ],
  "experience": [
    {
      "date": "Ongoing",
      "title": "Depth Estimation from Fisheye Images",
      "affiliation": "",
      "body": "Fisheye lenses capture a wide field of view, but the relationship between image position and viewing direction differs from that of a pinhole camera. My work focuses on predicting depth across this field of view, including the strongly distorted periphery."
    },
    {
      "date": "Research internship",
      "title": "3D Single-Object Tracking",
      "affiliation": "State Key Laboratory of Networking and Switching Technology, BUPT",
      "body": "I reproduced CXTrack, PTTR, BEVTrack, P2P and PillarTrack in PyTorch. I then studied how bird’s-eye view (BEV) features, multi-scale fusion and temporal information affect tracking in sparse point clouds.",
      "result": "On KITTI Tracking, my modified model improved on PillarTrack by an average of 2.775 points in Success and 3.075 points in Precision across cars, cyclists, pedestrians and vans."
    }
  ],
  "honors": [
    {
      "title": "Second-Class Scholarship",
      "body": "Beijing University of Posts and Telecommunications"
    },
    {
      "title": "Outstanding Student (三好学生)",
      "body": "Beijing University of Posts and Telecommunications"
    }
  ]
};
