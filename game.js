(() => {
  'use strict';

  const WORLD_W = 960;
  const WORLD_H = 640;
  const CELL = 80;
  const COLS = 12;
  const ROWS = 8;
  const HALF_MIRROR = 28;
  const WALL_HALF = 36;
  const CRYSTAL_R = 22;
  const EMITTER_R = 20;
  const HAZARD_R = 20;
  const BENCH_MIN_X = 6;
  const BENCH_MAX_X = WORLD_W - 6;
  const BENCH_MIN_Y = 6;
  const BENCH_MAX_Y = WORLD_H - 6;
  const MAX_RAY_DEPTH = 14;
  const MAX_RAY_SEGMENTS = 64;
  const MAX_PARTICLES = 240;
  const STORAGE_KEY = 'laser_puzzle_progress_v2';

  const CHAPTERS = [
    { id: 0, name: '第一章：基礎反射', range: '1-10', badge: '1-10 基礎反射' },
    { id: 1, name: '第二章：稜鏡分光', range: '11-20', badge: '11-20 稜鏡分光' },
    { id: 2, name: '第三章：定軸旋座', range: '21-30', badge: '21-30 定軸旋座' },
    { id: 3, name: '第四章：禁區迴避', range: '31-40', badge: '31-40 禁區迴避' },
    { id: 4, name: '第五章：雙源宗師', range: '41-50', badge: '41-50 雙源宗師' }
  ];

  const LEVELS = [
    {"id":0,"chapter":0,"shortTitle":"初光啟明","name":"第 1 關：初光啟明","hint":"拖曳兩面反射鏡繞過中央障礙牆，點擊鏡子或拖曳外圈手柄旋轉角度，點亮目標水晶。","par":4,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[5,3],[5,4],[5,5]],"crystals":[{"col":8,"row":2}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":3,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":6,"row":6,"angle":90}]},
    {"id":1,"chapter":0,"shortTitle":"曲徑通幽","name":"第 2 關：曲徑通幽","hint":"利用三面反射鏡繞出折線，避開上下兩道隔牆抵達右側水晶。","par":6,"emitters":[{"col":0,"row":2,"dirDeg":0}],"walls":[[4,0],[4,1],[4,2],[4,3],[6,2],[6,3],[6,4],[6,5]],"crystals":[{"col":9,"row":1}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":0},{"id":"p1","label":"反射鏡 2","type":"mirror","col":5,"row":6,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":6,"angle":0}]},
    {"id":2,"chapter":0,"shortTitle":"雙晶迴廊","name":"第 3 關：雙晶迴廊","hint":"能量水晶可讓光束穿透！引導單一雷射穿過狹窄光學通道，同時啟動兩顆水晶。","par":6,"emitters":[{"col":1,"row":1,"dirDeg":0}],"walls":[[4,3],[4,4],[4,5],[4,6],[4,7],[6,0],[6,1],[6,2],[6,3],[6,4],[7,4]],"crystals":[{"col":5,"row":3},{"col":9,"row":2}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":2,"row":5,"angle":0},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":6,"angle":90}]},
    {"id":3,"chapter":0,"shortTitle":"西向折返","name":"第 4 關：西向折返","hint":"發射器朝左側射出雷射，規劃折返路徑繞過中央壁壘點亮兩顆水晶。","par":4,"emitters":[{"col":10,"row":1,"dirDeg":180}],"walls":[[4,2],[5,2],[6,2],[7,2],[4,3],[4,4]],"crystals":[{"col":2,"row":4},{"col":8,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":5,"row":6,"angle":0}]},
    {"id":4,"chapter":0,"shortTitle":"垂直雙星","name":"第 5 關：垂直雙星","hint":"雷射向下發射，穿過第一顆水晶後折向右側，再爬升擊中右上方水晶。","par":6,"emitters":[{"col":2,"row":0,"dirDeg":90}],"walls":[[4,2],[4,3],[4,4],[4,5],[7,3],[8,3]],"crystals":[{"col":2,"row":3},{"col":9,"row":2}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":5,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":5,"row":7,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":9,"row":7,"angle":90}]},
    {"id":5,"chapter":0,"shortTitle":"交叉光影","name":"第 6 關：交叉光影","hint":"光束之間可以互相交叉！讓水平與垂直兩段光路在實驗台中央交會。","par":8,"emitters":[{"col":1,"row":3,"dirDeg":0}],"walls":[[7,2],[7,3],[7,4],[2,5],[3,5]],"crystals":[{"col":3,"row":3},{"col":4,"row":5},{"col":9,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":1,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":6,"angle":90}]},
    {"id":6,"chapter":0,"shortTitle":"方陣迷蹤","name":"第 7 關：方陣迷蹤","hint":"沿著中央要塞外圍折轉，從左側缺口切入內部核心啟動水晶。","par":8,"emitters":[{"col":1,"row":6,"dirDeg":0}],"walls":[[4,2],[5,2],[6,2],[7,2],[4,3],[7,3],[7,4],[4,5],[5,5],[6,5],[7,5]],"crystals":[{"col":9,"row":4},{"col":6,"row":1},{"col":5,"row":4}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":3,"row":7,"angle":0},{"id":"p1","label":"反射鏡 2","type":"mirror","col":10,"row":7,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":1,"row":2,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":1,"row":4,"angle":90}]},
    {"id":7,"chapter":0,"shortTitle":"雙門穿梭","name":"第 8 關：雙門穿梭","hint":"依序通過兩道隔牆閘門，將光束精準送達對側晶陣。","par":8,"emitters":[{"col":0,"row":1,"dirDeg":0}],"walls":[[3,0],[3,1],[3,2],[3,3],[3,5],[3,6],[3,7],[7,0],[7,1],[7,3],[7,4],[7,5],[7,6],[7,7]],"crystals":[{"col":4,"row":4},{"col":9,"row":2},{"col":11,"row":2}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":7,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":5,"row":7,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":6,"row":2,"angle":0}]},
    {"id":8,"chapter":0,"shortTitle":"螺旋核心","name":"第 9 關：螺旋核心","hint":"沿著順時針螺旋牆面一路向內盤旋，直達深處的目標水晶。","par":10,"emitters":[{"col":10,"row":0,"dirDeg":90}],"walls":[[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[9,2],[9,3],[9,4],[9,5],[9,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[4,5],[5,5],[6,5]],"crystals":[{"col":5,"row":7},{"col":4,"row":2},{"col":5,"row":4}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":11,"row":4,"angle":0},{"id":"p1","label":"反射鏡 2","type":"mirror","col":0,"row":6,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":0,"row":2,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":8,"row":0,"angle":90},{"id":"p4","label":"反射鏡 5","type":"mirror","col":11,"row":6,"angle":0}]},
    {"id":9,"chapter":0,"shortTitle":"五鏡連環","name":"第 10 關：五鏡連環","hint":"第一章終試：使用五面反射鏡完成大跨度折射，一舉點亮三顆水晶！","par":10,"emitters":[{"col":0,"row":7,"dirDeg":270}],"walls":[[2,2],[2,3],[2,4],[2,5],[5,1],[5,2],[5,5],[5,6],[8,3],[8,4],[8,5],[8,6]],"crystals":[{"col":3,"row":1},{"col":6,"row":4},{"col":10,"row":1}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":7,"angle":0},{"id":"p1","label":"反射鏡 2","type":"mirror","col":3,"row":7,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":6,"row":7,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":9,"row":7,"angle":90},{"id":"p4","label":"反射鏡 5","type":"mirror","col":10,"row":7,"angle":0}]},
    {"id":10,"chapter":1,"shortTitle":"一分為二","name":"第 11 關：一分為二","hint":"青色「分光鏡」可同時反射與穿透光束！將雷射一分為二啟動上下水晶。","par":4,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[5,2],[5,3],[5,5],[5,6]],"crystals":[{"col":4,"row":1},{"col":7,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":2,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":9,"row":6,"angle":0}]},
    {"id":11,"chapter":1,"shortTitle":"雙翼展開","name":"第 12 關：雙翼展開","hint":"分光鏡分出的兩束光線各自繞過障礙牆，分別點亮上下兩側水晶。","par":6,"emitters":[{"col":0,"row":3,"dirDeg":0}],"walls":[[5,0],[5,2],[5,4],[5,5],[5,6]],"crystals":[{"col":8,"row":1},{"col":7,"row":7}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":9,"row":6,"angle":90}]},
    {"id":12,"chapter":1,"shortTitle":"稜鏡交響","name":"第 13 關：稜鏡交響","hint":"將主光束一分為二，突破上下兩道閘門啟動全部三顆水晶。","par":8,"emitters":[{"col":0,"row":4,"dirDeg":0}],"walls":[[6,0],[6,2],[6,3],[6,4],[6,5],[6,7],[7,4],[8,4],[9,4],[10,4],[11,4]],"crystals":[{"col":3,"row":2},{"col":9,"row":1},{"col":9,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":2,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":1,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":4,"row":2,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":4,"row":7,"angle":0}]},
    {"id":13,"chapter":1,"shortTitle":"南北分流","name":"第 14 關：南北分流","hint":"向上發射的光束經分光後直穿上方水晶，另一路向左折轉下方啟動其餘兩顆。","par":6,"emitters":[{"col":5,"row":7,"dirDeg":270}],"walls":[[3,2],[4,2],[6,2],[7,2],[3,3],[7,3]],"crystals":[{"col":5,"row":1},{"col":2,"row":5},{"col":7,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":8,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":1,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":6,"angle":90}]},
    {"id":14,"chapter":1,"shortTitle":"連鎖分光","name":"第 15 關：連鎖分光","hint":"連續串聯兩面分光鏡，形成三條獨立光路同時點亮三顆目標水晶。","par":6,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[5,2],[5,3],[5,5],[5,6],[8,2],[8,3]],"crystals":[{"col":6,"row":1},{"col":7,"row":7},{"col":10,"row":4}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":2,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":1,"angle":0},{"id":"p2","label":"分光鏡 3","type":"splitter","col":9,"row":6,"angle":90}]},
    {"id":15,"chapter":1,"shortTitle":"雙叉對稱","name":"第 16 關：雙叉對稱","hint":"上下雙分流結構！規劃好每一條支線的折射順序啟動全部三顆水晶。","par":8,"emitters":[{"col":1,"row":3,"dirDeg":0}],"walls":[[4,2],[5,2],[4,4],[5,4],[7,4],[7,5]],"crystals":[{"col":8,"row":1},{"col":6,"row":6},{"col":9,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":0},{"id":"p2","label":"分光鏡 3","type":"splitter","col":10,"row":1,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":6,"angle":0}]},
    {"id":16,"chapter":1,"shortTitle":"光網矩陣","name":"第 17 關：光網矩陣","hint":"在中央構建十字形光網，讓四顆水晶同時進入共振狀態。","par":8,"emitters":[{"col":0,"row":2,"dirDeg":0}],"walls":[[5,3],[5,4],[7,3],[7,4]],"crystals":[{"col":6,"row":2},{"col":3,"row":7},{"col":8,"row":3},{"col":9,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":0},{"id":"p1","label":"分光鏡 2","type":"splitter","col":2,"row":6,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":6,"row":6,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":6,"angle":90}]},
    {"id":17,"chapter":1,"shortTitle":"十字回音","name":"第 18 關：十字回音","hint":"從頂端向下發射雷射，經兩級分光散射至實驗台四個角落。","par":8,"emitters":[{"col":5,"row":0,"dirDeg":90}],"walls":[[3,4],[4,4],[6,4],[7,4]],"crystals":[{"col":2,"row":6},{"col":5,"row":7},{"col":7,"row":5},{"col":9,"row":2}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":1,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":2,"angle":0},{"id":"p2","label":"分光鏡 3","type":"splitter","col":9,"row":7,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":7,"angle":0}]},
    {"id":18,"chapter":1,"shortTitle":"三線並進","name":"第 19 關：三線並進","hint":"透過三個平行光閘將單一雷射分成三條平行的水平光束。","par":8,"emitters":[{"col":0,"row":4,"dirDeg":0}],"walls":[[7,0],[7,2],[7,3],[7,5],[7,7]],"crystals":[{"col":4,"row":4},{"col":9,"row":1},{"col":10,"row":4},{"col":9,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":0},{"id":"p2","label":"分光鏡 3","type":"splitter","col":1,"row":7,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":2,"row":7,"angle":0}]},
    {"id":19,"chapter":1,"shortTitle":"分光大陣","name":"第 20 關：分光大陣","hint":"第二章終試：在四室隔間中精準協調兩面分光鏡與三面反射鏡，點亮全部四顆水晶！","par":10,"emitters":[{"col":1,"row":2,"dirDeg":0}],"walls":[[6,0],[6,1],[6,3],[6,4],[6,5],[6,7],[1,4],[2,4],[4,4],[5,4]],"crystals":[{"col":9,"row":1},{"col":3,"row":4},{"col":11,"row":6},{"col":11,"row":4}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":0},{"id":"p1","label":"反射鏡 2","type":"mirror","col":10,"row":1,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":1,"row":7,"angle":90},{"id":"p3","label":"分光鏡 4","type":"splitter","col":10,"row":6,"angle":0},{"id":"p4","label":"反射鏡 5","type":"mirror","col":10,"row":7,"angle":90}]},
    {"id":20,"chapter":2,"shortTitle":"鎖定轉軸","name":"第 21 關：鎖定轉軸","hint":"附帶銅環底座的鏡片位置固定無法移動，只能點擊或拖曳外圈旋轉角度！","par":3,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[6,3],[6,4],[6,5]],"crystals":[{"col":9,"row":1}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":4,"row":4,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":8,"row":6,"angle":0}]},
    {"id":21,"chapter":2,"shortTitle":"雙軸校準","name":"第 22 關：雙軸校準","hint":"調整兩座固定轉軸反射鏡的角度，再搭配一面活動鏡繞過高牆。","par":4,"emitters":[{"col":1,"row":2,"dirDeg":0}],"walls":[[6,0],[6,1],[6,2],[6,3],[6,4],[8,3],[8,4],[8,5]],"crystals":[{"col":4,"row":4},{"col":9,"row":2}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":4,"row":2,"angle":0,"fixedPos":true},{"id":"p1","label":"定軸反射鏡 2","type":"mirror","col":4,"row":6,"angle":135,"fixedPos":true},{"id":"p2","label":"反射鏡 3","type":"mirror","col":1,"row":6,"angle":0}]},
    {"id":22,"chapter":2,"shortTitle":"微調十五","name":"第 23 關：微調十五","hint":"使用 15° 角度校準，先以 15° 斜射穿過第一顆水晶，再調整攔截鏡將光束水平折返擊中第二顆水晶！","par":3,"emitters":[{"col":1,"row":2,"dirDeg":0}],"walls":[[6,2],[7,2],[5,5],[6,5]],"crystals":[{"col":5,"row":3},{"col":3,"row":4}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":3,"row":2,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":6,"angle":0}]},
    {"id":23,"chapter":2,"shortTitle":"定軸分光","name":"第 24 關：定軸分光","hint":"固定位置的青色分光鏡已鎖定在中央十字路口，配合活動鏡完成三點共振。","par":7,"emitters":[{"col":0,"row":4,"dirDeg":0}],"walls":[[6,0],[6,2],[6,3],[6,4],[6,5],[6,7]],"crystals":[{"col":3,"row":2},{"col":9,"row":1},{"col":9,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":3,"row":4,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":1,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":1,"row":6,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":4,"row":7,"angle":0}]},
    {"id":24,"chapter":2,"shortTitle":"三角斜射","name":"第 25 關：三角斜射","hint":"結合垂直轉角與 165° 精密斜射，精準偏移光路繞開正前方的阻擋塊。","par":2,"emitters":[{"col":2,"row":0,"dirDeg":90}],"walls":[[4,5],[6,4],[7,6],[8,5]],"crystals":[{"col":2,"row":3},{"col":7,"row":5},{"col":9,"row":4}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":2,"row":6,"angle":135,"fixedPos":true},{"id":"p1","label":"定軸反射鏡 2","type":"mirror","col":5,"row":6,"angle":90,"fixedPos":true}]},
    {"id":25,"chapter":2,"shortTitle":"軸心迷宮","name":"第 26 關：軸心迷宮","hint":"三座定軸鏡已預先安置於關鍵轉折點，找出唯一能串聯四點的正解角度組合。","par":5,"emitters":[{"col":1,"row":1,"dirDeg":0}],"walls":[[6,1],[5,2],[5,3],[5,4],[7,2],[7,3]],"crystals":[{"col":3,"row":4},{"col":9,"row":3},{"col":11,"row":1}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":3,"row":1,"angle":90,"fixedPos":true},{"id":"p1","label":"定軸反射鏡 2","type":"mirror","col":3,"row":6,"angle":135,"fixedPos":true},{"id":"p2","label":"定軸反射鏡 3","type":"mirror","col":9,"row":6,"angle":0,"fixedPos":true},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":6,"angle":90}]},
    {"id":26,"chapter":2,"shortTitle":"雙軸雙分","name":"第 27 關：雙軸雙分","hint":"固定分光鏡與固定反射鏡協同運作，再由兩面活動鏡將光束送入晶室。","par":6,"emitters":[{"col":0,"row":3,"dirDeg":0}],"walls":[[5,0],[5,2],[5,4],[5,5],[5,6],[5,7]],"crystals":[{"col":8,"row":1},{"col":9,"row":5},{"col":7,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":4,"row":3,"angle":90,"fixedPos":true},{"id":"p1","label":"定軸反射鏡 2","type":"mirror","col":4,"row":1,"angle":0,"fixedPos":true},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":1,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":7,"angle":0}]},
    {"id":27,"chapter":2,"shortTitle":"斜光穿針","name":"第 28 關：斜光穿針","hint":"將定軸鏡調校為 165°，讓雷射以斜角穿過上下牆縫，再以 75° 鏡面水平折返擊中左側水晶！","par":3,"emitters":[{"col":1,"row":5,"dirDeg":0}],"walls":[[6,2],[6,5],[7,5],[8,3]],"crystals":[{"col":6,"row":4},{"col":3,"row":3}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":4,"row":5,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":2,"angle":0}]},
    {"id":28,"chapter":2,"shortTitle":"旋座交錯","name":"第 29 關：旋座交錯","hint":"兩座固定分光鏡形成上下交織的光路，利用兩面活動鏡完成四點同時點亮。","par":6,"emitters":[{"col":1,"row":3,"dirDeg":0}],"walls":[[5,2],[5,4],[8,2],[8,4]],"crystals":[{"col":3,"row":1},{"col":10,"row":3},{"col":4,"row":6},{"col":2,"row":1}],"hazards":[],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":3,"row":3,"angle":90,"fixedPos":true},{"id":"p1","label":"定軸分光鏡 2","type":"splitter","col":7,"row":3,"angle":90,"fixedPos":true},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":6,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":1,"row":6,"angle":0}]},
    {"id":29,"chapter":2,"shortTitle":"精密光台","name":"第 30 關：精密光台","hint":"第三章終試：協調三座固定旋座與兩面活動鏡，點亮實驗台全部四顆水晶！","par":7,"emitters":[{"col":1,"row":6,"dirDeg":0}],"walls":[[4,3],[4,4],[4,5],[7,2],[7,3],[7,4],[7,5]],"crystals":[{"col":3,"row":0},{"col":5,"row":1},{"col":9,"row":3},{"col":6,"row":3}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":3,"row":6,"angle":90,"fixedPos":true},{"id":"p1","label":"定軸分光鏡 2","type":"splitter","col":3,"row":1,"angle":0,"fixedPos":true},{"id":"p2","label":"定軸反射鏡 3","type":"mirror","col":9,"row":1,"angle":90,"fixedPos":true},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":7,"angle":90},{"id":"p4","label":"反射鏡 5","type":"mirror","col":1,"row":1,"angle":0}]},
    {"id":30,"chapter":3,"shortTitle":"危險感測","name":"第 31 關：危險感測","hint":"紅色「禁區感測器」被雷射擊中即無法過關！讓光束穿過水晶後在進入禁區前折射向上。","par":4,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[6,3],[6,4],[6,5]],"crystals":[{"col":3,"row":4},{"col":9,"row":2}],"hazards":[[8,4]],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":2,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":9,"row":6,"angle":0}]},
    {"id":31,"chapter":3,"shortTitle":"擦身而過","name":"第 32 關：擦身而過","hint":"兩側都佈滿紅色感測器，沿唯一的安全中線折射並繞過上下禁區。","par":4,"emitters":[{"col":0,"row":2,"dirDeg":0}],"walls":[[4,0],[4,1],[4,2]],"crystals":[{"col":2,"row":4},{"col":9,"row":5}],"hazards":[[1,3],[3,3],[5,4],[5,6],[2,7]],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":0},{"id":"p1","label":"反射鏡 2","type":"mirror","col":8,"row":6,"angle":90}]},
    {"id":32,"chapter":3,"shortTitle":"截斷餘光","name":"第 33 關：截斷餘光","hint":"分光鏡透射出的餘光正對紅色感測器！快在水晶後方攔截並折轉該光束去點亮第二顆水晶。","par":4,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[5,1],[5,2]],"crystals":[{"col":3,"row":1},{"col":6,"row":4},{"col":7,"row":6}],"hazards":[[9,4]],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":10,"row":6,"angle":0}]},
    {"id":33,"chapter":3,"shortTitle":"暗礁迷航","name":"第 34 關：暗礁迷航","hint":"場上遍布禁區感測器，利用三面鏡片繞出曲折航道安全抵達目標水晶。","par":6,"emitters":[{"col":1,"row":1,"dirDeg":0}],"walls":[[5,0],[5,1],[5,2]],"crystals":[{"col":3,"row":4},{"col":9,"row":2}],"hazards":[[3,6],[6,4],[9,6]],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":5,"row":6,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":6,"angle":90}]},
    {"id":34,"chapter":3,"shortTitle":"雙險夾道","name":"第 35 關：雙險夾道","hint":"注意固定旋座鏡的反光方向！選錯角度會直接把雷射彈向鄰近感測器。","par":3,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[6,2],[6,3],[6,4]],"crystals":[{"col":4,"row":2},{"col":9,"row":1}],"hazards":[[4,6],[8,4],[9,5]],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":4,"row":4,"angle":45,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":90}]},
    {"id":35,"chapter":3,"shortTitle":"分流避雷","name":"第 36 關：分流避雷","hint":"使用分光鏡分出兩路光束，並確保透射與反射末端都不會觸發紅色禁區。","par":4,"emitters":[{"col":0,"row":3,"dirDeg":0}],"walls":[[5,0],[5,1],[5,5],[5,6]],"crystals":[{"col":3,"row":1},{"col":7,"row":3},{"col":9,"row":6}],"hazards":[[3,6],[10,3],[7,6]],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":10,"row":1,"angle":0}]},
    {"id":36,"chapter":3,"shortTitle":"斜線閃避","name":"第 37 關：斜線閃避","hint":"利用 15° 精密斜射穿過感測器夾縫，再以 105° 鏡面水平折返安全點亮兩顆水晶！","par":3,"emitters":[{"col":1,"row":2,"dirDeg":0}],"walls":[[6,2],[7,2],[2,4]],"crystals":[{"col":5,"row":3},{"col":3,"row":4}],"hazards":[[4,3],[7,4],[3,5]],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":3,"row":2,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":9,"row":6,"angle":0}]},
    {"id":37,"chapter":3,"shortTitle":"四面楚歌","name":"第 38 關：四面楚歌","hint":"四顆禁區感測器包圍中央區域，透過分光與外圍折轉將光線安全送達三顆水晶。","par":8,"emitters":[{"col":1,"row":4,"dirDeg":0}],"walls":[[6,3],[6,4],[8,1],[10,6]],"crystals":[{"col":3,"row":2},{"col":7,"row":1},{"col":8,"row":6}],"hazards":[[3,6],[5,2],[9,2],[10,5]],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":9,"row":1,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":1,"row":7,"angle":0}]},
    {"id":38,"chapter":3,"shortTitle":"危牆護盾","name":"第 39 關：危牆護盾","hint":"巧用障礙牆作為終端擋板：讓每條貫穿水晶的光線及時轉彎或擋停，絕不越線觸發感測器。","par":7,"emitters":[{"col":0,"row":2,"dirDeg":0}],"walls":[[4,3],[4,4],[7,3],[9,6]],"crystals":[{"col":2,"row":5},{"col":5,"row":2},{"col":7,"row":4},{"col":9,"row":5}],"hazards":[[2,7],[8,6],[10,2],[4,1]],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":2,"row":2,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":6,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":5,"row":6,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":1,"angle":0}]},
    {"id":39,"chapter":3,"shortTitle":"極限避障","name":"第 40 關：極限避障","hint":"第四章終試：在五顆禁區感測器環伺下，精準引導雙分支光束點亮全部四顆水晶！","par":8,"emitters":[{"col":1,"row":1,"dirDeg":0}],"walls":[[5,2],[5,3],[5,4],[6,3],[10,5]],"crystals":[{"col":3,"row":4},{"col":6,"row":4},{"col":5,"row":1},{"col":9,"row":5}],"hazards":[[3,7],[7,6],[8,1],[6,2],[10,4]],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":3,"row":1,"angle":90,"fixedPos":true},{"id":"p1","label":"定軸反射鏡 2","type":"mirror","col":3,"row":6,"angle":135,"fixedPos":true},{"id":"p2","label":"反射鏡 3","type":"mirror","col":1,"row":6,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":1,"row":7,"angle":90},{"id":"p4","label":"反射鏡 5","type":"mirror","col":10,"row":7,"angle":0}]},
    {"id":40,"chapter":4,"shortTitle":"雙光初會","name":"第 41 關：雙光初會","hint":"第五章開啟雙雷射發射器！分別引導上下兩道光源啟動各自區域的目標水晶。","par":8,"emitters":[{"col":0,"row":2,"dirDeg":0},{"col":0,"row":5,"dirDeg":0}],"walls":[[4,3],[5,3],[6,3],[7,3]],"crystals":[{"col":8,"row":1},{"col":8,"row":6}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":2,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":3,"row":6,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":2,"row":7,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":3,"row":7,"angle":0}]},
    {"id":41,"chapter":4,"shortTitle":"交叉火力","name":"第 42 關：交叉火力","hint":"左右兩端對向射出雷射，透過三面鏡片協同轉向啟動三顆目標水晶。","par":6,"emitters":[{"col":0,"row":2,"dirDeg":0},{"col":11,"row":5,"dirDeg":180}],"walls":[[5,3],[6,3],[5,4],[6,4]],"crystals":[{"col":3,"row":6},{"col":10,"row":2},{"col":9,"row":5}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":10,"row":1,"angle":90},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":3,"angle":0}]},
    {"id":42,"chapter":4,"shortTitle":"合流共振","name":"第 43 關：合流共振","hint":"雙發射器搭配一面分光鏡，將三道光脈匯集點亮全部三顆水晶。","par":6,"emitters":[{"col":1,"row":1,"dirDeg":0},{"col":1,"row":6,"dirDeg":0}],"walls":[[4,5],[5,2],[5,3],[5,4],[5,5]],"crystals":[{"col":4,"row":4},{"col":9,"row":1},{"col":9,"row":3}],"hazards":[],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":2,"row":4,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":5,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":4,"angle":90}]},
    {"id":43,"chapter":4,"shortTitle":"雙源定軸","name":"第 44 關：雙源定軸","hint":"校準兩座固定旋座鏡，再以活動鏡為兩束光源架起通往水晶的橋樑。","par":6,"emitters":[{"col":0,"row":4,"dirDeg":0},{"col":11,"row":2,"dirDeg":180}],"walls":[[5,1],[5,2],[5,4],[5,5]],"crystals":[{"col":3,"row":1},{"col":7,"row":6},{"col":6,"row":4}],"hazards":[],"pieces":[{"id":"p0","label":"定軸反射鏡 1","type":"mirror","col":3,"row":4,"angle":45,"fixedPos":true},{"id":"p1","label":"定軸反射鏡 2","type":"mirror","col":8,"row":2,"angle":0,"fixedPos":true},{"id":"p2","label":"反射鏡 3","type":"mirror","col":1,"row":6,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":6,"angle":0}]},
    {"id":44,"chapter":4,"shortTitle":"鏡面雙面用","name":"第 45 關：鏡面雙面用","hint":"反射鏡正反兩面皆可反光！讓左右兩道發射器光束同時撞擊同一面鏡子的兩側！","par":4,"emitters":[{"col":1,"row":3,"dirDeg":0},{"col":9,"row":3,"dirDeg":180}],"walls":[[3,1],[3,5],[7,2],[7,5]],"crystals":[{"col":5,"row":2},{"col":5,"row":6},{"col":10,"row":1}],"hazards":[],"pieces":[{"id":"p0","label":"反射鏡 1","type":"mirror","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":2,"row":6,"angle":0}]},
    {"id":45,"chapter":4,"shortTitle":"雙源避險","name":"第 46 關：雙源避險","hint":"雙雷射同時運作時，務必留意兩路光線是否都不會誤觸禁區感測器。","par":10,"emitters":[{"col":0,"row":2,"dirDeg":0},{"col":0,"row":5,"dirDeg":0}],"walls":[[5,3],[6,3],[5,4],[6,4],[8,4]],"crystals":[{"col":3,"row":1},{"col":7,"row":2},{"col":5,"row":6},{"col":7,"row":5}],"hazards":[[4,1],[10,2],[8,5],[7,7]],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":9,"row":1,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":2,"row":6,"angle":0},{"id":"p3","label":"反射鏡 4","type":"mirror","col":1,"row":7,"angle":90},{"id":"p4","label":"反射鏡 5","type":"mirror","col":10,"row":6,"angle":90}]},
    {"id":46,"chapter":4,"shortTitle":"光陣交織","name":"第 47 關：光陣交織","hint":"垂直與水平雙光源交織，搭配定軸分光鏡同時點亮四顆水晶。","par":9,"emitters":[{"col":2,"row":0,"dirDeg":90},{"col":0,"row":6,"dirDeg":0}],"walls":[[2,7],[4,2],[4,4],[7,3],[9,4]],"crystals":[{"col":2,"row":6},{"col":8,"row":1},{"col":9,"row":3},{"col":7,"row":4}],"hazards":[[1,5],[7,2],[9,5]],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":2,"row":3,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":6,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":9,"row":6,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":10,"row":6,"angle":0},{"id":"p4","label":"反射鏡 5","type":"mirror","col":10,"row":7,"angle":90}]},
    {"id":47,"chapter":4,"shortTitle":"四路匯聚","name":"第 48 關：四路匯聚","hint":"雙發射器各自驅動一面分光鏡，構成四條獨立支線精準閃避禁區並點亮四顆水晶。","par":8,"emitters":[{"col":0,"row":2,"dirDeg":0},{"col":11,"row":5,"dirDeg":180}],"walls":[[5,3],[6,3],[5,4],[6,4]],"crystals":[{"col":3,"row":0},{"col":8,"row":0},{"col":8,"row":7},{"col":3,"row":7}],"hazards":[[10,2],[1,5],[4,1],[7,6]],"pieces":[{"id":"p0","label":"分光鏡 1","type":"splitter","col":1,"row":6,"angle":90},{"id":"p1","label":"反射鏡 2","type":"mirror","col":10,"row":1,"angle":0},{"id":"p2","label":"分光鏡 3","type":"splitter","col":10,"row":7,"angle":90},{"id":"p3","label":"反射鏡 4","type":"mirror","col":1,"row":7,"angle":0}]},
    {"id":48,"chapter":4,"shortTitle":"雙軸雙源","name":"第 49 關：雙軸雙源","hint":"結合兩座固定旋座、雙雷射與多顆禁區感測器，同步啟動五顆目標水晶！","par":8,"emitters":[{"col":0,"row":1,"dirDeg":0},{"col":11,"row":6,"dirDeg":180}],"walls":[[4,3],[5,3],[6,3],[7,3],[4,4],[5,2],[8,1],[8,5]],"crystals":[{"col":3,"row":4},{"col":5,"row":4},{"col":6,"row":1},{"col":9,"row":3},{"col":11,"row":2}],"hazards":[[9,1],[1,6],[4,5],[6,4]],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":3,"row":1,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":3,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":10,"row":4,"angle":90},{"id":"p3","label":"定軸反射鏡 4","type":"mirror","col":9,"row":6,"angle":135,"fixedPos":true},{"id":"p4","label":"反射鏡 5","type":"mirror","col":10,"row":5,"angle":0}]},
    {"id":49,"chapter":4,"shortTitle":"萬象歸宗","name":"第 50 關：萬象歸宗","hint":"第 50 關最終試煉！調度雙發射器、固定與活動分光鏡及反射鏡，突破四重禁區啟動全部五顆水晶！","par":8,"emitters":[{"col":0,"row":4,"dirDeg":0},{"col":11,"row":2,"dirDeg":180}],"walls":[[5,3],[6,3],[5,5],[6,5],[8,0],[7,7],[11,5]],"crystals":[{"col":3,"row":2},{"col":6,"row":0},{"col":7,"row":6},{"col":8,"row":7},{"col":10,"row":5}],"hazards":[[1,2],[10,0],[5,6],[11,6]],"pieces":[{"id":"p0","label":"定軸分光鏡 1","type":"splitter","col":3,"row":4,"angle":90,"fixedPos":true},{"id":"p1","label":"反射鏡 2","type":"mirror","col":1,"row":7,"angle":0},{"id":"p2","label":"反射鏡 3","type":"mirror","col":2,"row":6,"angle":90},{"id":"p3","label":"定軸反射鏡 4","type":"mirror","col":8,"row":2,"angle":0,"fixedPos":true},{"id":"p4","label":"分光鏡 5","type":"splitter","col":10,"row":7,"angle":90}]}
  ];

  // DOM References
  const stageWrapEl = document.querySelector('.stage-wrap');
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const levelTitleEl = document.getElementById('level-title');
  const btnPrevStageEl = document.getElementById('btn-prev-stage');
  const btnOpenLevelsEl = document.getElementById('btn-open-levels');
  const btnNextStageEl = document.getElementById('btn-next-stage');
  const hazardBadgeEl = document.getElementById('hazard-badge');
  const crystalCountEl = document.getElementById('crystal-count');
  const moveCountEl = document.getElementById('move-count');
  const parCountEl = document.getElementById('par-count');
  const selectionInfoEl = document.getElementById('selection-info');

  const levelModalEl = document.getElementById('level-modal');
  const totalProgressTextEl = document.getElementById('total-progress-text');
  const btnCloseLevelsEl = document.getElementById('btn-close-levels');
  const levelGridEl = document.getElementById('level-grid');
  const chapterTabEls = CHAPTERS.map((_, i) => document.getElementById(`chapter-tab-${i}`));

  const victoryModalEl = document.getElementById('victory-modal');
  const victoryHeadingEl = document.getElementById('victory-heading');
  const victorySubtitleEl = document.getElementById('victory-subtitle');
  const victoryMovesEl = document.getElementById('victory-moves');
  const victoryParEl = document.getElementById('victory-par');
  const victoryRatingEl = document.getElementById('victory-rating');
  const victoryTotalRowEl = document.getElementById('victory-total-row');
  const btnReplayEl = document.getElementById('btn-replay-level');
  const btnNextEl = document.getElementById('btn-next-level');

  const btnRotCcw45El = document.getElementById('btn-rot-ccw45');
  const btnRotCcw15El = document.getElementById('btn-rot-ccw15');
  const btnRotCw15El = document.getElementById('btn-rot-cw15');
  const btnRotCw45El = document.getElementById('btn-rot-cw45');
  const btnResetEl = document.getElementById('btn-reset-level');

  // Game State
  const state = {
    levelIndex: 0,
    modalChapter: 0,
    moves: 0,
    levelSolved: false,
    isPortraitView: false,
    solvedLevels: new Array(LEVELS.length).fill(false),
    bestMoves: new Array(LEVELS.length).fill(null),
    emitters: [],
    walls: [],
    crystals: [],
    hazards: [],
    pieces: [],
    selectedId: null,
    hoveredId: null,
    hoverZone: null,
    raySegments: [],
    impactPoints: [],
    particles: [],
    victoryTimer: null,
    lastTime: 0,
    elapsed: 0
  };

  const dragState = {
    active: false,
    mode: null,
    pieceId: null,
    pointerId: null,
    startWorldX: 0,
    startWorldY: 0,
    startCol: 0,
    startRow: 0,
    startAngle: 0,
    pointerStartAngle: 0,
    hasDragged: false,
    previewCol: 0,
    previewRow: 0
  };

  // Progress Persistence (wrapped safely for sandboxed environments)
  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.solvedLevels) && parsed.solvedLevels.length === LEVELS.length) {
        state.solvedLevels = parsed.solvedLevels.map(Boolean);
      }
      if (Array.isArray(parsed.bestMoves) && parsed.bestMoves.length === LEVELS.length) {
        state.bestMoves = parsed.bestMoves.map((v) => (typeof v === 'number' && v > 0 ? v : null));
      }
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          solvedLevels: state.solvedLevels,
          bestMoves: state.bestMoves
        })
      );
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  // Utility Math
  function cellCenter(col, row) {
    return {
      x: col * CELL + CELL * 0.5,
      y: row * CELL + CELL * 0.5
    };
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function normalizeDeg(deg) {
    let d = deg % 360;
    if (d < 0) d += 360;
    return d;
  }

  function opticalOrientationDeg(deg) {
    let d = deg % 180;
    if (d < 0) d += 180;
    return Math.round(d * 100) / 100;
  }

  function shortestAngleDiff(target, source) {
    let diff = (target - source) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return diff;
  }

  function cross2(ax, ay, bx, by) {
    return ax * by - ay * bx;
  }

  function clientToWorld(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return { x: 0, y: 0 };
    }
    if (state.isPortraitView) {
      const vx = ((clientX - rect.left) / rect.width) * WORLD_H;
      const vy = ((clientY - rect.top) / rect.height) * WORLD_W;
      return {
        x: vy,
        y: WORLD_H - vx
      };
    }
    return {
      x: ((clientX - rect.left) / rect.width) * WORLD_W,
      y: ((clientY - rect.top) / rect.height) * WORLD_H
    };
  }

  function getPieceById(id) {
    return state.pieces.find((p) => p.id === id) || null;
  }

  function getPieceVectors(piece) {
    const rad = (piece.angle * Math.PI) / 180;
    const tx = Math.cos(rad);
    const ty = Math.sin(rad);
    const nx = -ty;
    const ny = tx;
    return {
      tx,
      ty,
      nx,
      ny,
      ax: piece.x - HALF_MIRROR * tx,
      ay: piece.y - HALF_MIRROR * ty,
      bx: piece.x + HALF_MIRROR * tx,
      by: piece.y + HALF_MIRROR * ty
    };
  }

  function getRotationKnobPositions(piece) {
    const rad = (piece.angle * Math.PI) / 180;
    const nx = -Math.sin(rad);
    const ny = Math.cos(rad);
    const r = 42;
    return [
      { x: piece.x + r * nx, y: piece.y + r * ny },
      { x: piece.x - r * nx, y: piece.y - r * ny }
    ];
  }

  function computeStars(moves, par) {
    if (moves <= par) return 3;
    if (moves <= par + 2) return 2;
    return 1;
  }

  function formatStars(count) {
    if (count === 3) return '★★★';
    if (count === 2) return '★★☆';
    return '★☆☆';
  }

  // Cell Occupancy
  function isCellOccupied(col, row, ignorePieceId = null) {
    if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return true;
    for (const em of state.emitters) {
      if (em.col === col && em.row === row) return true;
    }
    for (const w of state.walls) {
      if (w.col === col && w.row === row) return true;
    }
    for (const c of state.crystals) {
      if (c.col === col && c.row === row) return true;
    }
    for (const h of state.hazards) {
      if (h.col === col && h.row === row) return true;
    }
    for (const p of state.pieces) {
      if (p.id !== ignorePieceId && p.col === col && p.row === row) return true;
    }
    return false;
  }

  function findNearestAvailableCell(wx, wy, ignorePieceId) {
    const targetCol = clamp(Math.floor(wx / CELL), 0, COLS - 1);
    const targetRow = clamp(Math.floor(wy / CELL), 0, ROWS - 1);
    if (!isCellOccupied(targetCol, targetRow, ignorePieceId)) {
      return { col: targetCol, row: targetRow };
    }

    let bestCol = targetCol;
    let bestRow = targetRow;
    let bestDistSq = Infinity;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (isCellOccupied(c, r, ignorePieceId)) continue;
        const center = cellCenter(c, r);
        const dx = wx - center.x;
        const dy = wy - center.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < bestDistSq) {
          bestDistSq = distSq;
          bestCol = c;
          bestRow = r;
        }
      }
    }
    return { col: bestCol, row: bestRow };
  }

  // Ray-Optics Physics Solver
  function intersectRaySegment(ox, oy, dx, dy, ax, ay, bx, by) {
    const vx = bx - ax;
    const vy = by - ay;
    const wx = ox - ax;
    const wy = oy - ay;
    const denom = cross2(dx, dy, vx, vy);
    if (Math.abs(denom) < 1e-8) return null;

    const t = cross2(vx, vy, wx, wy) / denom;
    const u = cross2(dx, dy, wx, wy) / denom;
    if (t > 0.6 && u >= -1e-4 && u <= 1 + 1e-4) {
      return { t, x: ox + t * dx, y: oy + t * dy };
    }
    return null;
  }

  function intersectRayAABB(ox, oy, dx, dy, minX, maxX, minY, maxY, wantExit = false) {
    let tmin = -Infinity;
    let tmax = Infinity;

    if (Math.abs(dx) < 1e-9) {
      if (ox < minX || ox > maxX) return null;
    } else {
      const invX = 1 / dx;
      let t1 = (minX - ox) * invX;
      let t2 = (maxX - ox) * invX;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }

    if (Math.abs(dy) < 1e-9) {
      if (oy < minY || oy > maxY) return null;
    } else {
      const invY = 1 / dy;
      let t1 = (minY - oy) * invY;
      let t2 = (maxY - oy) * invY;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }

    const t = wantExit ? tmax : tmin;
    if (t > 0.6 && Number.isFinite(t)) {
      return { t, x: ox + t * dx, y: oy + t * dy };
    }
    return null;
  }

  function intersectRayCircle(ox, oy, dx, dy, cx, cy, r) {
    const fx = ox - cx;
    const fy = oy - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    const disc = b * b - 4 * c;
    if (disc < 0) return null;
    const sqrtD = Math.sqrt(disc);
    const t1 = (-b - sqrtD) * 0.5;
    if (t1 > 0.6) {
      return { t: t1, x: ox + t1 * dx, y: oy + t1 * dy };
    }
    return null;
  }

  function pointToSegmentDistSq(px, py, ax, ay, bx, by) {
    const sx = bx - ax;
    const sy = by - ay;
    const lenSq = sx * sx + sy * sy;
    if (lenSq <= 1e-8) {
      return (px - ax) ** 2 + (py - ay) ** 2;
    }
    const u = clamp(((px - ax) * sx + (py - ay) * sy) / lenSq, 0, 1);
    const cx = ax + u * sx;
    const cy = ay + u * sy;
    return (px - cx) ** 2 + (py - cy) ** 2;
  }

  function solveOptics() {
    for (const c of state.crystals) c.active = false;
    for (const h of state.hazards) h.triggered = false;
    state.raySegments = [];
    state.impactPoints = [];

    const queue = [];
    for (const em of state.emitters) {
      const emRad = (em.dirDeg * Math.PI) / 180;
      const d0x = Math.cos(emRad);
      const d0y = Math.sin(emRad);
      queue.push({
        ox: em.x + (EMITTER_R + 2) * d0x,
        oy: em.y + (EMITTER_R + 2) * d0y,
        dx: d0x,
        dy: d0y,
        depth: 0,
        intensity: 1
      });
    }

    const visited = new Set();

    while (queue.length > 0 && state.raySegments.length < MAX_RAY_SEGMENTS) {
      const ray = queue.shift();
      if (ray.depth > MAX_RAY_DEPTH || ray.intensity < 0.15) continue;

      const key = `${Math.round(ray.ox)},${Math.round(ray.oy)},${Math.round(ray.dx * 1000)},${Math.round(ray.dy * 1000)}`;
      if (visited.has(key)) continue;
      visited.add(key);

      let nearestT = Infinity;
      let hit = null;

      // 1. Bench inner boundary
      const benchHit = intersectRayAABB(
        ray.ox, ray.oy, ray.dx, ray.dy,
        BENCH_MIN_X, BENCH_MAX_X, BENCH_MIN_Y, BENCH_MAX_Y, true
      );
      if (benchHit && benchHit.t < nearestT) {
        nearestT = benchHit.t;
        hit = { type: 'wall', x: benchHit.x, y: benchHit.y };
      }

      // 2. Obstacle walls
      for (const w of state.walls) {
        const wHit = intersectRayAABB(
          ray.ox, ray.oy, ray.dx, ray.dy,
          w.x - WALL_HALF, w.x + WALL_HALF, w.y - WALL_HALF, w.y + WALL_HALF, false
        );
        if (wHit && wHit.t < nearestT) {
          nearestT = wHit.t;
          hit = { type: 'wall', x: wHit.x, y: wHit.y };
        }
      }

      // 3. Emitter housings
      for (const em of state.emitters) {
        const emDistSq = (ray.ox - em.x) ** 2 + (ray.oy - em.y) ** 2;
        if (emDistSq > (EMITTER_R + 4) ** 2) {
          const emHit = intersectRayCircle(ray.ox, ray.oy, ray.dx, ray.dy, em.x, em.y, EMITTER_R);
          if (emHit && emHit.t < nearestT) {
            nearestT = emHit.t;
            hit = { type: 'wall', x: emHit.x, y: emHit.y };
          }
        }
      }

      // 4. Overload hazard sensors
      for (let i = 0; i < state.hazards.length; i++) {
        const h = state.hazards[i];
        const hHit = intersectRayCircle(ray.ox, ray.oy, ray.dx, ray.dy, h.x, h.y, HAZARD_R);
        if (hHit && hHit.t < nearestT) {
          nearestT = hHit.t;
          hit = { type: 'hazard', x: hHit.x, y: hHit.y, hazardIndex: i };
        }
      }

      // 5. Mirrors & splitters
      for (const p of state.pieces) {
        const vec = getPieceVectors(p);
        const pHit = intersectRaySegment(
          ray.ox, ray.oy, ray.dx, ray.dy,
          vec.ax, vec.ay, vec.bx, vec.by
        );
        if (pHit && pHit.t < nearestT) {
          nearestT = pHit.t;
          hit = {
            type: p.type,
            x: pHit.x,
            y: pHit.y,
            nx: vec.nx,
            ny: vec.ny
          };
        }
      }

      if (!hit) continue;

      state.raySegments.push({
        x1: ray.ox,
        y1: ray.oy,
        x2: hit.x,
        y2: hit.y,
        intensity: ray.intensity
      });

      for (const c of state.crystals) {
        const dSq = pointToSegmentDistSq(c.x, c.y, ray.ox, ray.oy, hit.x, hit.y);
        if (dSq <= CRYSTAL_R * CRYSTAL_R) {
          c.active = true;
        }
      }

      state.impactPoints.push({
        x: hit.x,
        y: hit.y,
        type: hit.type,
        intensity: ray.intensity
      });

      if (hit.type === 'hazard') {
        state.hazards[hit.hazardIndex].triggered = true;
      } else if (hit.type === 'mirror' || hit.type === 'splitter') {
        const dotDN = ray.dx * hit.nx + ray.dy * hit.ny;
        if (Math.abs(dotDN) > 1e-4) {
          const rx = ray.dx - 2 * dotDN * hit.nx;
          const ry = ray.dy - 2 * dotDN * hit.ny;
          const rLen = Math.hypot(rx, ry) || 1;
          queue.push({
            ox: hit.x,
            oy: hit.y,
            dx: rx / rLen,
            dy: ry / rLen,
            depth: ray.depth + 1,
            intensity: hit.type === 'mirror' ? ray.intensity * 0.96 : ray.intensity * 0.88
          });
        }
        if (hit.type === 'splitter') {
          queue.push({
            ox: hit.x,
            oy: hit.y,
            dx: ray.dx,
            dy: ray.dy,
            depth: ray.depth + 1,
            intensity: ray.intensity * 0.88
          });
        }
      }
    }
  }

  // Particle System
  function spawnParticle(p) {
    if (state.particles.length >= MAX_PARTICLES) {
      state.particles.shift();
    }
    state.particles.push(p);
  }

  function spawnCelebrationBurst() {
    for (const c of state.crystals) {
      for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.16;
        const speed = 55 + Math.random() * 145;
        const isTeal = i % 2 === 0;
        spawnParticle({
          x: c.x,
          y: c.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.75 + Math.random() * 0.55,
          size: 2.2 + Math.random() * 2.5,
          color: isTeal ? '45, 212, 191' : '255, 196, 112',
          drag: 2.2
        });
      }
    }
  }

  function updateParticles(dt) {
    if (state.raySegments.length > 0 && Math.random() < 0.75) {
      const seg = state.raySegments[Math.floor(Math.random() * state.raySegments.length)];
      const dx = seg.x2 - seg.x1;
      const dy = seg.y2 - seg.y1;
      const len = Math.hypot(dx, dy);
      if (len > 20) {
        const t = Math.random();
        const ux = dx / len;
        const uy = dy / len;
        const perp = (Math.random() - 0.5) * 14;
        spawnParticle({
          x: seg.x1 + dx * t,
          y: seg.y1 + dy * t,
          vx: ux * (38 + Math.random() * 35) - uy * perp,
          vy: uy * (38 + Math.random() * 35) + ux * perp,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.35,
          size: 1.4 + Math.random() * 1.4,
          color: '255, 198, 128',
          drag: 1.0
        });
      }
    }

    if (state.impactPoints.length > 0 && Math.random() < 0.65) {
      const pt = state.impactPoints[Math.floor(Math.random() * state.impactPoints.length)];
      const angle = Math.random() * Math.PI * 2;
      const speed = 14 + Math.random() * 34;
      let color = '255, 130, 82';
      if (pt.type === 'splitter') color = '56, 189, 248';
      else if (pt.type === 'hazard') color = '248, 113, 113';
      spawnParticle({
        x: pt.x,
        y: pt.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.32 + Math.random() * 0.28,
        size: 1.4 + Math.random() * 1.6,
        color,
        drag: 2.5
      });
    }

    for (const c of state.crystals) {
      if (c.active && Math.random() < 0.35) {
        const a = Math.random() * Math.PI * 2;
        const r = 6 + Math.random() * 14;
        spawnParticle({
          x: c.x + Math.cos(a) * r,
          y: c.y + Math.sin(a) * r,
          vx: (Math.random() - 0.5) * 18,
          vy: -18 - Math.random() * 24,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.45,
          size: 1.6 + Math.random() * 1.8,
          color: '45, 212, 191',
          drag: 1.2
        });
      }
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        state.particles.splice(i, 1);
        continue;
      }
      const damp = Math.exp(-p.drag * dt);
      p.vx *= damp;
      p.vy *= damp;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  // Level Management & Modal
  function loadLevel(index) {
    if (state.victoryTimer) {
      clearTimeout(state.victoryTimer);
      state.victoryTimer = null;
    }

    const safeIdx = clamp(index, 0, LEVELS.length - 1);
    const level = LEVELS[safeIdx];
    state.levelIndex = safeIdx;
    state.modalChapter = level.chapter;
    state.moves = 0;
    state.levelSolved = false;
    state.particles = [];
    dragState.active = false;
    dragState.mode = null;
    dragState.pieceId = null;

    state.emitters = level.emitters.map((em) => {
      const pos = cellCenter(em.col, em.row);
      return { col: em.col, row: em.row, x: pos.x, y: pos.y, dirDeg: em.dirDeg };
    });

    state.walls = level.walls.map(([col, row]) => {
      const pos = cellCenter(col, row);
      return { col, row, x: pos.x, y: pos.y };
    });

    state.crystals = level.crystals.map((c, idx) => {
      const pos = cellCenter(c.col, c.row);
      return { id: `c${idx}`, col: c.col, row: c.row, x: pos.x, y: pos.y, active: false };
    });

    state.hazards = (level.hazards || []).map(([col, row], idx) => {
      const pos = cellCenter(col, row);
      return { id: `h${idx}`, col, row, x: pos.x, y: pos.y, triggered: false };
    });

    state.pieces = level.pieces.map((p) => {
      const pos = cellCenter(p.col, p.row);
      return {
        id: p.id,
        label: p.label,
        type: p.type,
        fixedPos: Boolean(p.fixedPos),
        col: p.col,
        row: p.row,
        x: pos.x,
        y: pos.y,
        angle: p.angle
      };
    });

    state.selectedId = state.pieces.length > 0 ? state.pieces[0].id : null;
    state.hoveredId = null;
    state.hoverZone = null;

    hideVictoryModal();
    closeLevelModal();
    solveOptics();
    updateHUD();
  }

  function renderLevelModal() {
    const solvedCount = state.solvedLevels.filter(Boolean).length;
    let totalStars = 0;
    for (let i = 0; i < LEVELS.length; i++) {
      if (state.solvedLevels[i]) {
        const best = state.bestMoves[i] ?? LEVELS[i].par;
        totalStars += computeStars(best, LEVELS[i].par);
      }
    }
    totalProgressTextEl.textContent = `已通關 ${solvedCount} / ${LEVELS.length} 關 · 累計 ${totalStars} ★`;

    chapterTabEls.forEach((tab, idx) => {
      tab.classList.toggle('active', idx === state.modalChapter);
    });

    const startIdx = state.modalChapter * 10;
    const endIdx = Math.min(startIdx + 10, LEVELS.length);
    levelGridEl.innerHTML = '';

    for (let i = startIdx; i < endIdx; i++) {
      const lv = LEVELS[i];
      const isCurrent = i === state.levelIndex;
      const isSolved = state.solvedLevels[i];
      const best = state.bestMoves[i];

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `level-tile-${i}`;
      btn.className = 'level-tile' + (isCurrent ? ' current' : '') + (isSolved ? ' solved' : '');

      const numStr = String(i + 1).padStart(2, '0');
      let starText = '☆☆☆';
      let starClass = 'level-tile-stars unsolved';
      let metaText = `標準 ${lv.par} 步`;

      if (isSolved && best !== null) {
        starText = formatStars(computeStars(best, lv.par));
        starClass = 'level-tile-stars';
        metaText = `最佳 ${best} / ${lv.par} 步`;
      }

      btn.innerHTML =
        `<div class="level-tile-top">` +
          `<span class="level-tile-num">${numStr}</span>` +
          `<span class="${starClass}">${starText}</span>` +
        `</div>` +
        `<div class="level-tile-name">${lv.shortTitle}</div>` +
        `<div class="level-tile-meta">${metaText}</div>`;

      btn.addEventListener('click', () => {
        loadLevel(i);
      });
      levelGridEl.appendChild(btn);
    }
  }

  function openLevelModal() {
    state.modalChapter = LEVELS[state.levelIndex].chapter;
    renderLevelModal();
    levelModalEl.classList.add('visible');
  }

  function closeLevelModal() {
    levelModalEl.classList.remove('visible');
  }

  function updateHUD() {
    const level = LEVELS[state.levelIndex];
    const activeCount = state.crystals.filter((c) => c.active).length;
    const totalCount = state.crystals.length;
    const anyHazard = state.hazards.some((h) => h.triggered);
    const solvedCount = state.solvedLevels.filter(Boolean).length;

    levelTitleEl.textContent = `${CHAPTERS[level.chapter].name} · ${level.name}`;
    btnOpenLevelsEl.textContent = `第 ${state.levelIndex + 1} / ${LEVELS.length} 關 · 已通關 ${solvedCount}/${LEVELS.length} ▾`;
    btnPrevStageEl.disabled = state.levelIndex <= 0;
    btnNextStageEl.disabled = state.levelIndex >= LEVELS.length - 1;

    hazardBadgeEl.classList.toggle('triggered', anyHazard);

    crystalCountEl.textContent = `${activeCount} / ${totalCount}`;
    crystalCountEl.classList.toggle('energized', activeCount === totalCount && !anyHazard);

    moveCountEl.textContent = String(state.moves);
    parCountEl.textContent = `標準 ${level.par} 步`;

    const selected = getPieceById(state.selectedId);
    if (anyHazard) {
      selectionInfoEl.classList.add('warning');
      selectionInfoEl.innerHTML =
        '<strong>⚠ 光束觸發禁區感測器！</strong> 請調整鏡片角度或位置，避開紅色核心並點亮所有水晶。';
    } else if (selected) {
      selectionInfoEl.classList.remove('warning');
      const typeText = selected.type === 'splitter' ? '分光鏡' : '反射鏡';
      const fixedText = selected.fixedPos ? '定軸 · ' : '';
      const dispAngle = Math.round(normalizeDeg(selected.angle));
      selectionInfoEl.innerHTML =
        `已選取 <strong>${selected.label}</strong>（${fixedText}${typeText} · ${dispAngle}°） — ${level.hint}`;
    } else {
      selectionInfoEl.classList.remove('warning');
      selectionInfoEl.textContent = level.hint;
    }

    const disableButtons = state.levelSolved || !selected;
    btnRotCcw45El.disabled = disableButtons;
    btnRotCcw15El.disabled = disableButtons;
    btnRotCw15El.disabled = disableButtons;
    btnRotCw45El.disabled = disableButtons;
  }

  function showVictoryModal() {
    const level = LEVELS[state.levelIndex];
    const par = level.par;
    const moves = state.moves;
    const stars = computeStars(moves, par);
    const rating = formatStars(stars);

    const isLastLevel = state.levelIndex === LEVELS.length - 1;
    victoryHeadingEl.textContent = isLastLevel ? '全數 50 關完成！' : `${level.name} 過關！`;
    victorySubtitleEl.textContent = isLastLevel
      ? '恭喜成為光學大師！你已完成全數 5 個章節共 50 道雷射解謎試煉。'
      : '雷射光束成功導通並安全點亮了本關所有目標水晶。';

    victoryMovesEl.textContent = `${moves} 步`;
    victoryParEl.textContent = `${par} 步`;
    victoryRatingEl.textContent = rating;

    const solvedCount = state.solvedLevels.filter(Boolean).length;
    if (solvedCount > 0) {
      victoryTotalRowEl.textContent = `總冒險進度：已完成 ${solvedCount} / ${LEVELS.length} 關`;
      victoryTotalRowEl.classList.add('visible');
    } else {
      victoryTotalRowEl.classList.remove('visible');
    }

    btnNextEl.textContent = isLastLevel ? '回到第 1 關' : '下一關';
    victoryModalEl.classList.add('visible');
  }

  function hideVictoryModal() {
    victoryModalEl.classList.remove('visible');
  }

  function checkVictory() {
    if (dragState.active || state.levelSolved) return;
    const allCrystals = state.crystals.length > 0 && state.crystals.every((c) => c.active);
    const noHazards = state.hazards.every((h) => !h.triggered);
    if (allCrystals && noHazards) {
      state.levelSolved = true;
      state.solvedLevels[state.levelIndex] = true;
      const prevBest = state.bestMoves[state.levelIndex];
      if (prevBest === null || state.moves < prevBest) {
        state.bestMoves[state.levelIndex] = state.moves;
      }
      saveProgress();
      updateHUD();
      spawnCelebrationBurst();
      state.victoryTimer = setTimeout(() => {
        state.victoryTimer = null;
        showVictoryModal();
      }, 500);
    }
  }

  function rotateSelectedBy(deltaDeg) {
    if (state.levelSolved) return;
    const piece = getPieceById(state.selectedId);
    if (!piece) return;

    const prevOrient = opticalOrientationDeg(piece.angle);
    piece.angle = normalizeDeg(Math.round(piece.angle + deltaDeg));
    const nextOrient = opticalOrientationDeg(piece.angle);

    if (prevOrient !== nextOrient) {
      state.moves += 1;
    }

    solveOptics();
    updateHUD();
    checkVictory();
  }

  // Hit-Testing & Pointer Interaction
  function hitTestPieces(wx, wy, isTouch = false) {
    const knobRadius = isTouch ? 22 : 15;
    const ringMin = isTouch ? 34 : 30;
    const ringMax = isTouch ? 58 : 52;
    const bodyRadius = isTouch ? 36 : 30;

    const ringOrder = [];
    if (state.selectedId) {
      const s = getPieceById(state.selectedId);
      if (s) ringOrder.push(s);
    }
    for (const p of state.pieces) {
      if (p.id !== state.selectedId) ringOrder.push(p);
    }

    for (const p of ringOrder) {
      const knobs = getRotationKnobPositions(p);
      for (const k of knobs) {
        if (Math.hypot(wx - k.x, wy - k.y) <= knobRadius) {
          return { piece: p, zone: 'rotate' };
        }
      }
      const dist = Math.hypot(wx - p.x, wy - p.y);
      if (p.id === state.selectedId && dist > ringMin && dist <= ringMax) {
        return { piece: p, zone: 'rotate' };
      }
    }

    let closest = null;
    let closestDist = bodyRadius;
    for (const p of state.pieces) {
      const d = Math.hypot(wx - p.x, wy - p.y);
      if (d <= closestDist) {
        closestDist = d;
        closest = p;
      }
    }
    if (closest) {
      return { piece: closest, zone: 'body' };
    }

    return null;
  }

  function updateCursor() {
    if (dragState.active) {
      canvas.style.cursor = dragState.mode === 'move' ? 'grabbing' : 'crosshair';
      return;
    }
    if (state.hoverZone === 'rotate') {
      canvas.style.cursor = 'crosshair';
    } else if (state.hoverZone === 'body') {
      const hovered = getPieceById(state.hoveredId);
      canvas.style.cursor = hovered && hovered.fixedPos ? 'pointer' : 'grab';
    } else {
      canvas.style.cursor = 'default';
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (state.levelSolved) return;
    if (e.button === 2) return;

    const pos = clientToWorld(e.clientX, e.clientY);
    const hit = hitTestPieces(pos.x, pos.y, e.pointerType === 'touch');
    if (!hit) {
      state.selectedId = null;
      updateHUD();
      return;
    }

    const piece = hit.piece;
    state.selectedId = piece.id;
    state.hoveredId = piece.id;
    state.hoverZone = hit.zone;

    dragState.active = true;
    dragState.mode = piece.fixedPos || hit.zone === 'rotate' ? 'rotate' : 'move';
    dragState.pieceId = piece.id;
    dragState.pointerId = e.pointerId;
    dragState.startWorldX = pos.x;
    dragState.startWorldY = pos.y;
    dragState.startCol = piece.col;
    dragState.startRow = piece.row;
    dragState.startAngle = piece.angle;
    dragState.pointerStartAngle = (Math.atan2(pos.y - piece.y, pos.x - piece.x) * 180) / Math.PI;
    dragState.hasDragged = false;
    dragState.previewCol = piece.col;
    dragState.previewRow = piece.row;

    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {
      // Ignore synthetic events
    }

    updateHUD();
    updateCursor();
  });

  canvas.addEventListener('pointermove', (e) => {
    const pos = clientToWorld(e.clientX, e.clientY);

    if (!dragState.active) {
      if (!state.levelSolved) {
        const hit = hitTestPieces(pos.x, pos.y);
        state.hoveredId = hit ? hit.piece.id : null;
        state.hoverZone = hit ? hit.zone : null;
      } else {
        state.hoveredId = null;
        state.hoverZone = null;
      }
      updateCursor();
      return;
    }

    const piece = getPieceById(dragState.pieceId);
    if (!piece) return;

    const distMoved = Math.hypot(pos.x - dragState.startWorldX, pos.y - dragState.startWorldY);
    if (distMoved > 5) {
      dragState.hasDragged = true;
    }

    if (dragState.mode === 'move') {
      if (dragState.hasDragged) {
        piece.x = clamp(pos.x, CELL * 0.5, WORLD_W - CELL * 0.5);
        piece.y = clamp(pos.y, CELL * 0.5, WORLD_H - CELL * 0.5);
        const target = findNearestAvailableCell(piece.x, piece.y, piece.id);
        dragState.previewCol = target.col;
        dragState.previewRow = target.row;
        solveOptics();
      }
    } else if (dragState.mode === 'rotate') {
      if (dragState.hasDragged) {
        const curAngle = (Math.atan2(pos.y - piece.y, pos.x - piece.x) * 180) / Math.PI;
        const delta = shortestAngleDiff(curAngle, dragState.pointerStartAngle);
        const raw = normalizeDeg(dragState.startAngle + delta);
        const snapped15 = Math.round(raw / 15) * 15;
        if (Math.abs(shortestAngleDiff(raw, snapped15)) < 4) {
          piece.angle = normalizeDeg(snapped15);
        } else {
          piece.angle = raw;
        }
        solveOptics();
        updateHUD();
      }
    }
  });

  function finishPointerDrag(e) {
    if (!dragState.active) return;

    const piece = getPieceById(dragState.pieceId);
    const mode = dragState.mode;
    const wasDragged = dragState.hasDragged;
    const startCol = dragState.startCol;
    const startRow = dragState.startRow;
    const startAngle = dragState.startAngle;
    const previewCol = dragState.previewCol;
    const previewRow = dragState.previewRow;

    dragState.active = false;
    dragState.mode = null;
    dragState.pieceId = null;

    if (e && e.pointerId !== undefined) {
      try {
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch (_) {
        // Ignore synthetic events
      }
    }

    if (piece && !state.levelSolved) {
      if (mode === 'move') {
        if (!wasDragged) {
          const center = cellCenter(startCol, startRow);
          piece.col = startCol;
          piece.row = startRow;
          piece.x = center.x;
          piece.y = center.y;

          const prevOrient = opticalOrientationDeg(piece.angle);
          piece.angle = normalizeDeg(Math.round(piece.angle + 45));
          if (opticalOrientationDeg(piece.angle) !== prevOrient) {
            state.moves += 1;
          }
        } else {
          const center = cellCenter(previewCol, previewRow);
          piece.col = previewCol;
          piece.row = previewRow;
          piece.x = center.x;
          piece.y = center.y;
          if (previewCol !== startCol || previewRow !== startRow) {
            state.moves += 1;
          }
        }
      } else if (mode === 'rotate') {
        if (!wasDragged) {
          const prevOrient = opticalOrientationDeg(startAngle);
          piece.angle = normalizeDeg(Math.round(startAngle + 45));
          if (opticalOrientationDeg(piece.angle) !== prevOrient) {
            state.moves += 1;
          }
        } else {
          piece.angle = normalizeDeg(Math.round(piece.angle / 15) * 15);
          if (opticalOrientationDeg(piece.angle) !== opticalOrientationDeg(startAngle)) {
            state.moves += 1;
          }
        }
      }
    }

    solveOptics();
    updateHUD();
    updateCursor();
    checkVictory();
  }

  canvas.addEventListener('pointerup', finishPointerDrag);

  canvas.addEventListener('pointercancel', () => {
    if (!dragState.active) return;
    const piece = getPieceById(dragState.pieceId);
    if (piece) {
      const center = cellCenter(dragState.startCol, dragState.startRow);
      piece.col = dragState.startCol;
      piece.row = dragState.startRow;
      piece.x = center.x;
      piece.y = center.y;
      piece.angle = dragState.startAngle;
    }
    dragState.active = false;
    dragState.mode = null;
    dragState.pieceId = null;
    solveOptics();
    updateHUD();
    updateCursor();
  });

  canvas.addEventListener('pointerleave', () => {
    if (!dragState.active) {
      state.hoveredId = null;
      state.hoverZone = null;
      updateCursor();
    }
  });

  canvas.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    if (state.levelSolved) return;
    const pos = clientToWorld(e.clientX, e.clientY);
    const hit = hitTestPieces(pos.x, pos.y);
    if (hit) {
      state.selectedId = hit.piece.id;
      rotateSelectedBy(-45);
    }
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (state.levelSolved) return;
      const pos = clientToWorld(e.clientX, e.clientY);
      const hit = hitTestPieces(pos.x, pos.y);
      if (hit) {
        e.preventDefault();
        state.selectedId = hit.piece.id;
        rotateSelectedBy(e.deltaY > 0 ? 15 : -15);
      }
    },
    { passive: false }
  );

  // UI Listeners
  btnPrevStageEl.addEventListener('click', () => {
    if (state.levelIndex > 0) loadLevel(state.levelIndex - 1);
  });
  btnNextStageEl.addEventListener('click', () => {
    if (state.levelIndex < LEVELS.length - 1) loadLevel(state.levelIndex + 1);
  });
  btnOpenLevelsEl.addEventListener('click', () => {
    if (levelModalEl.classList.contains('visible')) {
      closeLevelModal();
    } else {
      openLevelModal();
    }
  });
  btnCloseLevelsEl.addEventListener('click', closeLevelModal);
  levelModalEl.addEventListener('click', (e) => {
    if (e.target === levelModalEl) closeLevelModal();
  });
  chapterTabEls.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      state.modalChapter = idx;
      renderLevelModal();
    });
  });

  btnRotCcw45El.addEventListener('click', () => rotateSelectedBy(-45));
  btnRotCcw15El.addEventListener('click', () => rotateSelectedBy(-15));
  btnRotCw15El.addEventListener('click', () => rotateSelectedBy(15));
  btnRotCw45El.addEventListener('click', () => rotateSelectedBy(45));
  btnResetEl.addEventListener('click', () => loadLevel(state.levelIndex));

  btnReplayEl.addEventListener('click', () => loadLevel(state.levelIndex));
  btnNextEl.addEventListener('click', () => {
    const nextIndex = (state.levelIndex + 1) % LEVELS.length;
    loadLevel(nextIndex);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && levelModalEl.classList.contains('visible')) {
      closeLevelModal();
      return;
    }
    if (victoryModalEl.classList.contains('visible') || levelModalEl.classList.contains('visible')) return;
    if (e.key === 'ArrowLeft' || e.key === 'q' || e.key === 'Q') {
      e.preventDefault();
      rotateSelectedBy(-15);
    } else if (e.key === 'ArrowRight' || e.key === 'e' || e.key === 'E') {
      e.preventDefault();
      rotateSelectedBy(15);
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      loadLevel(state.levelIndex);
    }
  });

  // Canvas Rendering & Responsive Stage Sizing
  function fitCanvasToStage() {
    if (!stageWrapEl) return;
    const rect = stageWrapEl.getBoundingClientRect();
    const availW = Math.floor(rect.width);
    const availH = Math.floor(rect.height);
    if (availW <= 0 || availH <= 0) return;

    const wantPortrait = availH > availW * 1.05 && window.innerWidth < 768;
    state.isPortraitView = wantPortrait;

    const aspect = wantPortrait ? WORLD_H / WORLD_W : WORLD_W / WORLD_H;
    let drawW = availW;
    let drawH = drawW / aspect;
    if (drawH > availH) {
      drawH = availH;
      drawW = drawH * aspect;
    }

    canvas.style.width = `${Math.floor(drawW)}px`;
    canvas.style.height = `${Math.floor(drawH)}px`;
    syncCanvasResolution();
  }

  function syncCanvasResolution() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const logicalW = state.isPortraitView ? WORLD_H : WORLD_W;
    const logicalH = state.isPortraitView ? WORLD_W : WORLD_H;
    const targetW = Math.round(logicalW * dpr);
    const targetH = Math.round(logicalH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (state.isPortraitView) {
      ctx.translate(WORLD_H, 0);
      ctx.rotate(Math.PI / 2);
    }
  }

  function drawRoundedRect(x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    const radius = Math.min(r, w * 0.5, h * 0.5);
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function renderBench() {
    const bgGrad = ctx.createRadialGradient(WORLD_W * 0.5, WORLD_H * 0.45, 40, WORLD_W * 0.5, WORLD_H * 0.5, 680);
    bgGrad.addColorStop(0, '#121b27');
    bgGrad.addColorStop(0.65, '#0d141d');
    bgGrad.addColorStop(1, '#090e15');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    ctx.strokeStyle = 'rgba(226, 232, 240, 0.08)';
    ctx.lineWidth = 2;
    drawRoundedRect(BENCH_MIN_X, BENCH_MIN_Y, WORLD_W - BENCH_MIN_X * 2, WORLD_H - BENCH_MIN_Y * 2, 10);
    ctx.stroke();

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const pt = cellCenter(c, r);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(7, 10, 15, 0.85)';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (dragState.active && dragState.mode === 'move' && dragState.hasDragged) {
      const target = cellCenter(dragState.previewCol, dragState.previewRow);
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
      ctx.fillStyle = 'rgba(245, 158, 11, 0.07)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      drawRoundedRect(target.x - 33, target.y - 33, 66, 66, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  function renderWalls() {
    for (const w of state.walls) {
      const x = w.x - WALL_HALF;
      const y = w.y - WALL_HALF;
      const size = WALL_HALF * 2;

      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      drawRoundedRect(x + 2, y + 4, size, size, 8);
      ctx.fill();

      const grad = ctx.createLinearGradient(x, y, x + size, y + size);
      grad.addColorStop(0, '#273445');
      grad.addColorStop(0.5, '#1b2533');
      grad.addColorStop(1, '#131b26');
      ctx.fillStyle = grad;
      drawRoundedRect(x, y, size, size, 8);
      ctx.fill();

      ctx.strokeStyle = 'rgba(226, 232, 240, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
      drawRoundedRect(x + 7, y + 7, size - 14, size - 14, 4);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x + 14, y + size - 14);
      ctx.lineTo(x + size - 14, y + 14);
      ctx.stroke();

      const offsets = [
        [10, 10],
        [size - 10, 10],
        [10, size - 10],
        [size - 10, size - 10]
      ];
      ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
      for (const [ox, oy] of offsets) {
        ctx.beginPath();
        ctx.arc(x + ox, y + oy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function renderHazards() {
    for (const h of state.hazards) {
      const pulse = 0.8 + 0.2 * Math.sin(state.elapsed * (h.triggered ? 11 : 4) + h.col);
      ctx.save();
      ctx.translate(h.x, h.y);

      if (h.triggered) {
        const alertBloom = ctx.createRadialGradient(0, 0, 4, 0, 0, 42 * pulse);
        alertBloom.addColorStop(0, 'rgba(254, 202, 202, 0.82)');
        alertBloom.addColorStop(0.4, 'rgba(239, 68, 68, 0.48)');
        alertBloom.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = alertBloom;
        ctx.beginPath();
        ctx.arc(0, 0, 42 * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      // Armored sensor housing
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.arc(1, 3, 21, 0, Math.PI * 2);
      ctx.fill();

      const bodyGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, 20);
      bodyGrad.addColorStop(0, '#3f1d24');
      bodyGrad.addColorStop(1, '#1a1116');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = h.triggered ? '#fca5a5' : 'rgba(248, 113, 113, 0.55)';
      ctx.lineWidth = h.triggered ? 2.2 : 1.5;
      ctx.stroke();

      // Dashed caution ring
      ctx.strokeStyle = `rgba(248, 113, 113, ${h.triggered ? 0.9 : 0.4 * pulse})`;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Crimson core & X warning icon
      ctx.fillStyle = h.triggered ? '#fee2e2' : `rgba(239, 68, 68, ${0.75 * pulse})`;
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = h.triggered ? '#b91c1c' : '#fecaca';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-4, -4);
      ctx.lineTo(4, 4);
      ctx.moveTo(4, -4);
      ctx.lineTo(-4, 4);
      ctx.stroke();

      ctx.restore();
    }
  }

  function renderEmitters() {
    for (const em of state.emitters) {
      const rad = (em.dirDeg * Math.PI) / 180;
      const pulse = 0.88 + 0.12 * Math.sin(state.elapsed * 4.5 + em.row);

      ctx.save();
      ctx.translate(em.x, em.y);
      ctx.rotate(rad);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.beginPath();
      ctx.arc(2, 4, 24, 0, Math.PI * 2);
      ctx.fill();

      const bodyGrad = ctx.createLinearGradient(-22, -20, 22, 20);
      bodyGrad.addColorStop(0, '#334155');
      bodyGrad.addColorStop(1, '#1e293b');
      ctx.fillStyle = bodyGrad;
      drawRoundedRect(-22, -20, 40, 40, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.2)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const brassGrad = ctx.createLinearGradient(8, -10, 24, 10);
      brassGrad.addColorStop(0, '#d97706');
      brassGrad.addColorStop(0.5, '#fbbf24');
      brassGrad.addColorStop(1, '#b45309');
      ctx.fillStyle = brassGrad;
      drawRoundedRect(10, -9, 14, 18, 4);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 77, 61, ${0.9 * pulse})`;
      ctx.beginPath();
      ctx.arc(-2, 0, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff7ed';
      ctx.beginPath();
      ctx.arc(-2, 0, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function renderCrystals() {
    for (const c of state.crystals) {
      const pulse = 0.85 + 0.15 * Math.sin(state.elapsed * 5.2 + c.col);
      ctx.save();
      ctx.translate(c.x, c.y);

      ctx.fillStyle = 'rgba(11, 16, 23, 0.78)';
      ctx.beginPath();
      ctx.arc(0, 0, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = c.active ? 'rgba(45, 212, 191, 0.55)' : 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (c.active) {
        const bloom = ctx.createRadialGradient(0, 0, 2, 0, 0, 44 * pulse);
        bloom.addColorStop(0, 'rgba(236, 254, 255, 0.65)');
        bloom.addColorStop(0.35, 'rgba(45, 212, 191, 0.42)');
        bloom.addColorStop(1, 'rgba(45, 212, 191, 0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(0, 0, 44 * pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      const rOuter = 19;
      const rMid = 13;
      ctx.beginPath();
      ctx.moveTo(0, -rOuter);
      ctx.lineTo(rMid, -rMid * 0.55);
      ctx.lineTo(rOuter, 0);
      ctx.lineTo(rMid, rMid * 0.55);
      ctx.lineTo(0, rOuter);
      ctx.lineTo(-rMid, rMid * 0.55);
      ctx.lineTo(-rOuter, 0);
      ctx.lineTo(-rMid, -rMid * 0.55);
      ctx.closePath();

      if (c.active) {
        const fillGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, rOuter);
        fillGrad.addColorStop(0, '#ecfeff');
        fillGrad.addColorStop(0.45, '#5eead4');
        fillGrad.addColorStop(1, '#0d9488');
        ctx.fillStyle = fillGrad;
      } else {
        const fillGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, rOuter);
        fillGrad.addColorStop(0, 'rgba(94, 234, 212, 0.35)');
        fillGrad.addColorStop(1, 'rgba(20, 83, 89, 0.45)');
        ctx.fillStyle = fillGrad;
      }
      ctx.fill();

      ctx.strokeStyle = c.active ? '#ccfbf1' : 'rgba(94, 234, 212, 0.5)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.strokeStyle = c.active ? 'rgba(255, 255, 255, 0.65)' : 'rgba(153, 246, 228, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -rOuter);
      ctx.lineTo(0, rOuter);
      ctx.moveTo(-rOuter, 0);
      ctx.lineTo(rOuter, 0);
      ctx.stroke();

      ctx.restore();
    }
  }

  function renderLaserBeams() {
    if (state.raySegments.length === 0) return;

    const breathe = 0.92 + 0.08 * Math.sin(state.elapsed * 6.5);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const seg of state.raySegments) {
      const a = clamp(seg.intensity, 0.25, 1);

      ctx.strokeStyle = `rgba(255, 65, 50, ${0.14 * a * breathe})`;
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 132, 58, ${0.32 * a})`;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 198, 128, ${0.65 * a})`;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(255, 249, 240, ${0.95 * a})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(seg.x1, seg.y1);
      ctx.lineTo(seg.x2, seg.y2);
      ctx.stroke();
    }

    for (const em of state.emitters) {
      const emRad = (em.dirDeg * Math.PI) / 180;
      const nx = em.x + (EMITTER_R + 2) * Math.cos(emRad);
      const ny = em.y + (EMITTER_R + 2) * Math.sin(emRad);
      drawFlare(nx, ny, 22, '255, 150, 90', 0.72);
    }

    for (const pt of state.impactPoints) {
      let rgb = '255, 158, 92';
      if (pt.type === 'splitter') rgb = '125, 211, 252';
      else if (pt.type === 'hazard') rgb = '248, 113, 113';
      const radius = pt.type === 'wall' ? 18 : 24;
      drawFlare(pt.x, pt.y, radius * pt.intensity, rgb, 0.78 * pt.intensity);
    }

    ctx.restore();
  }

  function drawFlare(x, y, radius, rgb, alpha) {
    const grad = ctx.createRadialGradient(x, y, 0.5, x, y, radius);
    grad.addColorStop(0, `rgba(255, 250, 242, ${alpha})`);
    grad.addColorStop(0.35, `rgba(${rgb}, ${alpha * 0.58})`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function renderPieces() {
    for (const p of state.pieces) {
      const isSelected = p.id === state.selectedId;
      const isHovered = p.id === state.hoveredId;
      const showRing = (isSelected || isHovered) && !state.levelSolved;

      // Bolted fixed rotary base plate under mount
      if (p.fixedPos) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = '#19222f';
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (Math.PI / 4) * k + Math.PI / 8;
          const rx = Math.cos(a) * 20;
          const ry = Math.sin(a) * 20;
          if (k === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = isSelected ? 'rgba(245, 158, 11, 0.78)' : 'rgba(217, 119, 6, 0.45)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // 4 brass corner mounting bolts
        ctx.fillStyle = '#d97706';
        for (const [bx, by] of [[-12, -12], [12, -12], [-12, 12], [12, 12]]) {
          ctx.beginPath();
          ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (showRing) {
        ctx.save();
        ctx.strokeStyle = isSelected ? 'rgba(245, 158, 11, 0.52)' : 'rgba(226, 232, 240, 0.25)';
        ctx.lineWidth = isSelected ? 1.6 : 1.2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const knobs = getRotationKnobPositions(p);
        for (const k of knobs) {
          ctx.fillStyle = isSelected ? '#f59e0b' : '#94a3b8';
          ctx.beginPath();
          ctx.arc(k.x, k.y, isSelected ? 5.8 : 4.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#0b1017';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.angle * Math.PI) / 180);

      if (!p.fixedPos) {
        ctx.fillStyle = 'rgba(15, 23, 35, 0.86)';
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isSelected ? 'rgba(245, 158, 11, 0.5)' : 'rgba(148, 163, 184, 0.24)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      if (p.type === 'mirror') {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        drawRoundedRect(-HALF_MIRROR, -3, HALF_MIRROR * 2, 10, 4);
        ctx.fill();

        const plateGrad = ctx.createLinearGradient(-HALF_MIRROR, -5, HALF_MIRROR, 5);
        plateGrad.addColorStop(0, '#94a3b8');
        plateGrad.addColorStop(0.5, '#f8fafc');
        plateGrad.addColorStop(1, '#94a3b8');
        ctx.fillStyle = plateGrad;
        drawRoundedRect(-HALF_MIRROR, -4.5, HALF_MIRROR * 2, 9, 4);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-HALF_MIRROR + 3, -3.5);
        ctx.lineTo(HALF_MIRROR - 3, -3.5);
        ctx.moveTo(-HALF_MIRROR + 3, 3.5);
        ctx.lineTo(HALF_MIRROR - 3, 3.5);
        ctx.stroke();

        ctx.fillStyle = '#475569';
        drawRoundedRect(-HALF_MIRROR - 2, -6, 6, 12, 2);
        ctx.fill();
        drawRoundedRect(HALF_MIRROR - 4, -6, 6, 12, 2);
        ctx.fill();
      } else {
        const splitGrad = ctx.createLinearGradient(-HALF_MIRROR, -5, HALF_MIRROR, 5);
        splitGrad.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
        splitGrad.addColorStop(0.5, 'rgba(186, 230, 253, 0.85)');
        splitGrad.addColorStop(1, 'rgba(56, 189, 248, 0.42)');
        ctx.fillStyle = splitGrad;
        drawRoundedRect(-HALF_MIRROR, -4.5, HALF_MIRROR * 2, 9, 4);
        ctx.fill();

        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.fillStyle = '#0284c7';
        drawRoundedRect(-HALF_MIRROR - 2, -6, 6, 12, 2);
        ctx.fill();
        drawRoundedRect(HALF_MIRROR - 4, -6, 6, 12, 2);
        ctx.fill();
      }

      ctx.fillStyle = p.fixedPos ? '#f59e0b' : (isSelected ? '#fbbf24' : '#cbd5e1');
      ctx.beginPath();
      ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.restore();

      if (dragState.active && dragState.mode === 'rotate' && dragState.pieceId === p.id) {
        ctx.save();
        const label = `${Math.round(normalizeDeg(p.angle))}°`;
        if (state.isPortraitView) {
          const tx = p.x < 72 ? p.x + 62 : p.x - 58;
          const ty = clamp(p.y, 42, WORLD_H - 42);
          ctx.translate(tx, ty);
          ctx.rotate(-Math.PI / 2);
        } else {
          const bx = clamp(p.x, 42, WORLD_W - 42);
          const by = p.y < 76 ? p.y + 62 : p.y - 58;
          ctx.translate(bx, by);
        }
        ctx.fillStyle = 'rgba(11, 16, 23, 0.88)';
        drawRoundedRect(-24, -12, 48, 24, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#fef3c7';
        ctx.font = '600 12px "Inter", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, 0, 0);
        ctx.restore();
      }
    }
  }

  function renderParticles() {
    if (state.particles.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const p of state.particles) {
      const progress = p.life / p.maxLife;
      const alpha = (1 - progress) * (1 - progress) * 0.9;
      ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (1 - progress * 0.35), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderFrame(timestamp) {
    const dt = state.lastTime ? Math.min((timestamp - state.lastTime) / 1000, 0.05) : 0.016;
    state.lastTime = timestamp;
    state.elapsed += dt;

    syncCanvasResolution();
    updateParticles(dt);

    renderBench();
    renderWalls();
    renderHazards();
    renderCrystals();
    renderLaserBeams();
    renderEmitters();
    renderPieces();
    renderParticles();

    window.requestAnimationFrame(renderFrame);
  }

  if (typeof ResizeObserver === 'function' && stageWrapEl) {
    const ro = new ResizeObserver(() => {
      fitCanvasToStage();
    });
    ro.observe(stageWrapEl);
  }
  window.addEventListener('resize', fitCanvasToStage);

  // Boot
  loadProgress();
  loadLevel(0);
  fitCanvasToStage();
  window.requestAnimationFrame(renderFrame);
})();
