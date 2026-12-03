// TypeScript bindings for emscripten-generated code.  Automatically generated at compile time.
declare namespace RuntimeExports {
    function FS_createPath(...args: any[]): any;
    function FS_createDataFile(...args: any[]): any;
    function FS_preloadFile(parent: any, name: any, url: any, canRead?: any, canWrite?: any, dontCreateFile?: any, canOwn?: any, preFinish?: any): Promise<void>;
    function FS_unlink(...args: any[]): any;
    function FS_createLazyFile(...args: any[]): any;
    function FS_createDevice(...args: any[]): any;
    function addRunDependency(id: any): void;
    function removeRunDependency(id: any): void;
}
interface WasmModule {
  _free(_0: BigInt): void;
  _malloc(_0: BigInt): BigInt;
}

type EmbindString = ArrayBuffer|Uint8Array|Uint8ClampedArray|Int8Array|string;
export interface ClassHandle {
  isAliasOf(other: ClassHandle): boolean;
  delete(): void;
  deleteLater(): this;
  isDeleted(): boolean;
  // @ts-ignore - If targeting lower than ESNext, this symbol might not exist.
  [Symbol.dispose](): void;
  clone(): this;
}
export interface IntVector extends ClassHandle, Iterable<number> {
  push_back(_0: number): void;
  resize(_0: number, _1: number): void;
  size(): number;
  get(_0: number): number | undefined;
  set(_0: number, _1: number): boolean;
}

export interface CharVector extends ClassHandle, Iterable<number> {
  push_back(_0: number): void;
  resize(_0: number, _1: number): void;
  size(): number;
  get(_0: number): number | undefined;
  set(_0: number, _1: number): boolean;
}

export interface FloatVector extends ClassHandle, Iterable<number> {
  push_back(_0: number): void;
  resize(_0: number, _1: number): void;
  size(): number;
  get(_0: number): number | undefined;
  set(_0: number, _1: number): boolean;
}

export interface DoubleVector extends ClassHandle, Iterable<number> {
  push_back(_0: number): void;
  resize(_0: number, _1: number): void;
  size(): number;
  get(_0: number): number | undefined;
  set(_0: number, _1: number): boolean;
}

export interface StringVector extends ClassHandle, Iterable<string> {
  push_back(_0: EmbindString): void;
  resize(_0: number, _1: EmbindString): void;
  size(): number;
  get(_0: number): string | undefined;
  set(_0: number, _1: EmbindString): boolean;
}

export interface PointVector extends ClassHandle, Iterable<Point> {
  size(): number;
  get(_0: number): Point | undefined;
  push_back(_0: Point): void;
  resize(_0: number, _1: Point): void;
  set(_0: number, _1: Point): boolean;
}

export interface Point2fVector extends ClassHandle, Iterable<Point2f> {
  size(): number;
  get(_0: number): Point2f | undefined;
  push_back(_0: Point2f): void;
  resize(_0: number, _1: Point2f): void;
  set(_0: number, _1: Point2f): boolean;
}

export interface Point3fVector extends ClassHandle, Iterable<Point3f> {
  size(): number;
  get(_0: number): Point3f | undefined;
  push_back(_0: Point3f): void;
  resize(_0: number, _1: Point3f): void;
  set(_0: number, _1: Point3f): boolean;
}

export interface MatVector extends ClassHandle, Iterable<Mat> {
  size(): number;
  get(_0: number): Mat | undefined;
  push_back(_0: Mat): void;
  resize(_0: number, _1: Mat): void;
  set(_0: number, _1: Mat): boolean;
}

export interface RectVector extends ClassHandle, Iterable<Rect> {
  size(): number;
  get(_0: number): Rect | undefined;
  push_back(_0: Rect): void;
  resize(_0: number, _1: Rect): void;
  set(_0: number, _1: Rect): boolean;
}

export interface KeyPointVector extends ClassHandle, Iterable<KeyPoint> {
  size(): number;
  get(_0: number): KeyPoint | undefined;
  push_back(_0: KeyPoint): void;
  resize(_0: number, _1: KeyPoint): void;
  set(_0: number, _1: KeyPoint): boolean;
}

export interface DMatchVector extends ClassHandle, Iterable<DMatch> {
  size(): number;
  get(_0: number): DMatch | undefined;
  push_back(_0: DMatch): void;
  resize(_0: number, _1: DMatch): void;
  set(_0: number, _1: DMatch): boolean;
}

export interface CharVectorVector extends ClassHandle, Iterable<CharVector> {
  push_back(_0: CharVector): void;
  resize(_0: number, _1: CharVector): void;
  size(): number;
  get(_0: number): CharVector | undefined;
  set(_0: number, _1: CharVector): boolean;
}

export interface DMatchVectorVector extends ClassHandle, Iterable<DMatchVector> {
  push_back(_0: DMatchVector): void;
  resize(_0: number, _1: DMatchVector): void;
  size(): number;
  get(_0: number): DMatchVector | undefined;
  set(_0: number, _1: DMatchVector): boolean;
}

export interface KeyPointVectorVector extends ClassHandle, Iterable<KeyPointVector> {
  push_back(_0: KeyPointVector): void;
  resize(_0: number, _1: KeyPointVector): void;
  size(): number;
  get(_0: number): KeyPointVector | undefined;
  set(_0: number, _1: KeyPointVector): boolean;
}

export interface PointVectorVector extends ClassHandle, Iterable<PointVector> {
  push_back(_0: PointVector): void;
  resize(_0: number, _1: PointVector): void;
  size(): number;
  get(_0: number): PointVector | undefined;
  set(_0: number, _1: PointVector): boolean;
}

export interface Mat extends ClassHandle {
  rows: number;
  cols: number;
  readonly matSize: any;
  readonly step: any;
  readonly data: any;
  readonly data8S: any;
  readonly data16U: any;
  readonly data16S: any;
  readonly data32S: any;
  readonly data32F: any;
  readonly data64F: any;
  elemSize(): bigint;
  elemSize1(): bigint;
  channels(): number;
  convertTo(_0: Mat, _1: number, _2: number, _3: number): void;
  convertTo(_0: Mat, _1: number): void;
  convertTo(_0: Mat, _1: number, _2: number): void;
  total(): bigint;
  row(_0: number): Mat;
  create(_0: number, _1: number, _2: number): void;
  rowRange(_0: number, _1: number): Mat;
  copyTo(_0: Mat): void;
  copyTo(_0: Mat, _1: Mat): void;
  type(): number;
  empty(): boolean;
  colRange(_0: number, _1: number): Mat;
  step1(_0: number): bigint;
  mat_clone(): Mat;
  depth(): number;
  col(_0: number): Mat;
  dot(_0: Mat): number;
  mul(_0: Mat, _1: number): Mat;
  inv(_0: number): Mat;
  t(): Mat;
  diag(_0: number): Mat;
  diag(): Mat;
  isContinuous(): boolean;
  ptr(_0: number): any;
  ptr(_0: number, _1: number): any;
  ucharPtr(_0: number): any;
  ucharPtr(_0: number, _1: number): any;
  charPtr(_0: number): any;
  charPtr(_0: number, _1: number): any;
  shortPtr(_0: number): any;
  shortPtr(_0: number, _1: number): any;
  ushortPtr(_0: number): any;
  ushortPtr(_0: number, _1: number): any;
  intPtr(_0: number): any;
  intPtr(_0: number, _1: number): any;
  floatPtr(_0: number): any;
  floatPtr(_0: number, _1: number): any;
  doublePtr(_0: number): any;
  doublePtr(_0: number, _1: number): any;
  charAt(_0: number): number;
  charAt(_0: number, _1: number): number;
  charAt(_0: number, _1: number, _2: number): number;
  ucharAt(_0: number): number;
  ucharAt(_0: number, _1: number): number;
  ucharAt(_0: number, _1: number, _2: number): number;
  shortAt(_0: number): number;
  shortAt(_0: number, _1: number): number;
  shortAt(_0: number, _1: number, _2: number): number;
  ushortAt(_0: number): number;
  ushortAt(_0: number, _1: number): number;
  ushortAt(_0: number, _1: number, _2: number): number;
  intAt(_0: number): number;
  intAt(_0: number, _1: number): number;
  intAt(_0: number, _1: number, _2: number): number;
  floatAt(_0: number): number;
  floatAt(_0: number, _1: number): number;
  floatAt(_0: number, _1: number, _2: number): number;
  doubleAt(_0: number, _1: number, _2: number): number;
  doubleAt(_0: number): number;
  doubleAt(_0: number, _1: number): number;
  rowRange(_0: Range): Mat;
  colRange(_0: Range): Mat;
  create(_0: Size, _1: number): void;
  size(): Size;
  roi(_0: Rect): Mat;
  setTo(_0: Scalar): void;
  setTo(_0: Scalar, _1: Mat): void;
}

export type Range = {
  start: number,
  end: number
};

export type TermCriteria = {
  type: number,
  maxCount: number,
  epsilon: number
};

export type Size = {
  width: number,
  height: number
};

export type Size2f = {
  width: number,
  height: number
};

export type Point = {
  x: number,
  y: number
};

export type Point2f = {
  x: number,
  y: number
};

export type Point3f = {
  x: number,
  y: number
};

export type Rect = {
  x: number,
  y: number,
  width: number,
  height: number
};

export type Rect2f = {
  x: number,
  y: number,
  width: number,
  height: number
};

export type Rect2d = {
  x: number,
  y: number,
  width: number,
  height: number
};

export type RotatedRect = {
  center: Point2f,
  size: Size2f,
  angle: number
};

export type KeyPoint = {
  angle: number,
  class_id: number,
  octave: number,
  pt: Point2f,
  response: number,
  size: number
};

export type DMatch = {
  queryIdx: number,
  trainIdx: number,
  imgIdx: number,
  distance: number
};

export type Scalar = [ number, number, number, number ];

export type MinMaxLoc = {
  minVal: number,
  maxVal: number,
  minLoc: Point,
  maxLoc: Point
};

export type Circle = {
  center: Point2f,
  radius: number
};

export type Moments = {
  m00: number,
  m10: number,
  m01: number,
  m20: number,
  m11: number,
  m02: number,
  m30: number,
  m21: number,
  m12: number,
  m03: number,
  mu20: number,
  mu11: number,
  mu02: number,
  mu30: number,
  mu21: number,
  mu12: number,
  mu03: number,
  nu20: number,
  nu11: number,
  nu02: number,
  nu30: number,
  nu21: number,
  nu12: number,
  nu03: number
};

export interface Tracker extends ClassHandle {
  init(_0: Mat, _1: Rect): void;
  update(_0: Mat): any;
}

export interface Algorithm extends ClassHandle {
}

export interface AlignExposures extends Algorithm {
  process(_0: MatVector, _1: MatVector, _2: Mat, _3: Mat): void;
}

export interface AlignMTB extends AlignExposures {
  calculateShift(_0: Mat, _1: Mat): Point;
  computeBitmaps(_0: Mat, _1: Mat, _2: Mat): void;
  getCut(): boolean;
  getExcludeRange(): number;
  getMaxBits(): number;
  setCut(_0: boolean): void;
  setExcludeRange(_0: number): void;
  setMaxBits(_0: number): void;
  shiftMat(_0: Mat, _1: Mat, _2: Point): void;
}

export interface BackgroundSubtractor extends Algorithm {
  apply(_0: Mat, _1: Mat, _2: number): void;
  apply(_0: Mat, _1: Mat): void;
  apply1(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  apply1(_0: Mat, _1: Mat, _2: Mat): void;
  getBackgroundImage(_0: Mat): void;
}

export interface BackgroundSubtractorMOG2 extends BackgroundSubtractor {
  apply(_0: Mat, _1: Mat, _2: number): void;
  apply(_0: Mat, _1: Mat): void;
  apply1(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  apply1(_0: Mat, _1: Mat, _2: Mat): void;
}

export interface CLAHE extends Algorithm {
  apply(_0: Mat, _1: Mat): void;
  collectGarbage(): void;
  getClipLimit(): number;
  getTilesGridSize(): Size;
  setClipLimit(_0: number): void;
  setTilesGridSize(_0: Size): void;
}

export interface CalibrateCRF extends Algorithm {
  process(_0: MatVector, _1: Mat, _2: Mat): void;
}

export interface CalibrateDebevec extends CalibrateCRF {
  getLambda(): number;
  getRandom(): boolean;
  getSamples(): number;
  setLambda(_0: number): void;
  setRandom(_0: boolean): void;
  setSamples(_0: number): void;
}

export interface CalibrateRobertson extends CalibrateCRF {
  getMaxIter(): number;
  getRadiance(): Mat;
  getThreshold(): number;
  setMaxIter(_0: number): void;
  setThreshold(_0: number): void;
}

export interface DescriptorMatcher extends Algorithm {
  add(_0: MatVector): void;
  clear(): void;
  empty(): boolean;
  isMaskSupported(): boolean;
  knnMatch(_0: Mat, _1: Mat, _2: DMatchVectorVector, _3: number, _4: Mat, _5: boolean): void;
  knnMatch(_0: Mat, _1: Mat, _2: DMatchVectorVector, _3: number, _4: Mat): void;
  knnMatch(_0: Mat, _1: Mat, _2: DMatchVectorVector, _3: number): void;
  knnMatch1(_0: Mat, _1: DMatchVectorVector, _2: number, _3: MatVector, _4: boolean): void;
  knnMatch1(_0: Mat, _1: DMatchVectorVector, _2: number, _3: MatVector): void;
  knnMatch1(_0: Mat, _1: DMatchVectorVector, _2: number): void;
  match(_0: Mat, _1: Mat, _2: DMatchVector, _3: Mat): void;
  match(_0: Mat, _1: Mat, _2: DMatchVector): void;
  match1(_0: Mat, _1: DMatchVector, _2: MatVector): void;
  match1(_0: Mat, _1: DMatchVector): void;
  radiusMatch(_0: Mat, _1: Mat, _2: DMatchVectorVector, _3: number, _4: Mat, _5: boolean): void;
  radiusMatch(_0: Mat, _1: Mat, _2: DMatchVectorVector, _3: number, _4: Mat): void;
  radiusMatch(_0: Mat, _1: Mat, _2: DMatchVectorVector, _3: number): void;
  radiusMatch1(_0: Mat, _1: DMatchVectorVector, _2: number, _3: MatVector, _4: boolean): void;
  radiusMatch1(_0: Mat, _1: DMatchVectorVector, _2: number, _3: MatVector): void;
  radiusMatch1(_0: Mat, _1: DMatchVectorVector, _2: number): void;
  train(): void;
}

export interface BFMatcher extends DescriptorMatcher {
}

export interface FaceDetectorYN extends ClassHandle {
  detect(_0: Mat, _1: Mat): number;
  getInputSize(): Size;
  getNMSThreshold(): number;
  getScoreThreshold(): number;
  getTopK(): number;
  setInputSize(_0: Size): void;
  setNMSThreshold(_0: number): void;
  setScoreThreshold(_0: number): void;
  setTopK(_0: number): void;
}

export interface Feature2D extends Algorithm {
  compute(_0: Mat, _1: KeyPointVector, _2: Mat): void;
  compute1(_0: MatVector, _1: KeyPointVectorVector, _2: MatVector): void;
  defaultNorm(): number;
  descriptorSize(): number;
  descriptorType(): number;
  detect(_0: Mat, _1: KeyPointVector, _2: Mat): void;
  detect(_0: Mat, _1: KeyPointVector): void;
  detect1(_0: MatVector, _1: KeyPointVectorVector, _2: MatVector): void;
  detect1(_0: MatVector, _1: KeyPointVectorVector): void;
  detectAndCompute(_0: Mat, _1: Mat, _2: KeyPointVector, _3: Mat, _4: boolean): void;
  detectAndCompute(_0: Mat, _1: Mat, _2: KeyPointVector, _3: Mat): void;
  empty(): boolean;
  getDefaultName(): string;
}

export interface FastFeatureDetector extends Feature2D {
  getDefaultName(): string;
  setNonmaxSuppression(_0: boolean): void;
  setThreshold(_0: number): void;
  getNonmaxSuppression(): boolean;
  getThreshold(): number;
  getType(): FastFeatureDetector_DetectorType;
  setType(_0: FastFeatureDetector_DetectorType): void;
}

export interface FontFace extends ClassHandle {
  getInstance(_0: IntVector): boolean;
  getName(): string;
  set(_0: EmbindString): boolean;
  setInstance(_0: any): boolean;
}

export interface GFTTDetector extends Feature2D {
  getBlockSize(): number;
  getDefaultName(): string;
  getHarrisDetector(): boolean;
  getK(): number;
  getMaxFeatures(): number;
  getMinDistance(): number;
  getQualityLevel(): number;
  setBlockSize(_0: number): void;
  setHarrisDetector(_0: boolean): void;
  setK(_0: number): void;
  setMaxFeatures(_0: number): void;
  setMinDistance(_0: number): void;
  setQualityLevel(_0: number): void;
}

export interface GraphicalCodeDetector extends ClassHandle {
  decode(_0: Mat, _1: Mat, _2: Mat): string;
  decode(_0: Mat, _1: Mat): string;
  decodeMulti(_0: Mat, _1: Mat, _2: StringVector, _3: MatVector): boolean;
  decodeMulti(_0: Mat, _1: Mat, _2: StringVector): boolean;
  detect(_0: Mat, _1: Mat): boolean;
  detectAndDecode(_0: Mat, _1: Mat, _2: Mat): string;
  detectAndDecode(_0: Mat, _1: Mat): string;
  detectAndDecode(_0: Mat): string;
  detectAndDecodeMulti(_0: Mat, _1: StringVector, _2: Mat, _3: MatVector): boolean;
  detectAndDecodeMulti(_0: Mat, _1: StringVector, _2: Mat): boolean;
  detectAndDecodeMulti(_0: Mat, _1: StringVector): boolean;
  detectMulti(_0: Mat, _1: Mat): boolean;
}

export interface MSER extends Feature2D {
  detectRegions(_0: Mat, _1: PointVectorVector, _2: RectVector): void;
  getDefaultName(): string;
  getDelta(): number;
  getMaxArea(): number;
  getMinArea(): number;
  getPass2Only(): boolean;
  setDelta(_0: number): void;
  setMaxArea(_0: number): void;
  setMinArea(_0: number): void;
  setPass2Only(_0: boolean): void;
}

export interface MergeExposures extends Algorithm {
  process(_0: MatVector, _1: Mat, _2: Mat, _3: Mat): void;
}

export interface MergeDebevec extends MergeExposures {
  process(_0: MatVector, _1: Mat, _2: Mat, _3: Mat): void;
  process1(_0: MatVector, _1: Mat, _2: Mat): void;
}

export interface MergeMertens extends MergeExposures {
  getContrastWeight(): number;
  getExposureWeight(): number;
  getSaturationWeight(): number;
  process(_0: MatVector, _1: Mat, _2: Mat, _3: Mat): void;
  process1(_0: MatVector, _1: Mat): void;
  setContrastWeight(_0: number): void;
  setExposureWeight(_0: number): void;
  setSaturationWeight(_0: number): void;
}

export interface MergeRobertson extends MergeExposures {
  process(_0: MatVector, _1: Mat, _2: Mat, _3: Mat): void;
  process1(_0: MatVector, _1: Mat, _2: Mat): void;
}

export interface ORB extends Feature2D {
  getDefaultName(): string;
  getFastThreshold(): number;
  setEdgeThreshold(_0: number): void;
  setFastThreshold(_0: number): void;
  setFirstLevel(_0: number): void;
  setMaxFeatures(_0: number): void;
  setNLevels(_0: number): void;
  setPatchSize(_0: number): void;
  setScaleFactor(_0: number): void;
  setWTA_K(_0: number): void;
  setScoreType(_0: ORB_ScoreType): void;
}

export interface QRCodeDetector extends GraphicalCodeDetector {
  decodeCurved(_0: Mat, _1: Mat, _2: Mat): string;
  decodeCurved(_0: Mat, _1: Mat): string;
  detectAndDecodeCurved(_0: Mat, _1: Mat, _2: Mat): string;
  detectAndDecodeCurved(_0: Mat, _1: Mat): string;
  detectAndDecodeCurved(_0: Mat): string;
  setEpsX(_0: number): QRCodeDetector;
  setEpsY(_0: number): QRCodeDetector;
}

export interface QRCodeDetectorAruco extends GraphicalCodeDetector {
  setDetectorParameters(_0: QRCodeDetectorAruco_Params): QRCodeDetectorAruco;
  setArucoParameters(_0: aruco_DetectorParameters): void;
}

export interface QRCodeDetectorAruco_Params extends ClassHandle {
  minModuleSizeInPyramid: number;
  maxRotation: number;
  maxModuleSizeMismatch: number;
  maxTimingPatternMismatch: number;
  maxPenalties: number;
  maxColorsMismatch: number;
  scaleTimingPatternScore: number;
}

export interface ReduceParams extends ClassHandle {
  rtype: number;
  axes: IntVector;
  keepdims: boolean;
  dtype: number;
}

export interface SimpleBlobDetector extends Feature2D {
  getDefaultName(): string;
  getParams(): SimpleBlobDetector_Params;
  setParams(_0: SimpleBlobDetector_Params): void;
}

export interface SimpleBlobDetector_Params extends ClassHandle {
  thresholdStep: number;
  minThreshold: number;
  maxThreshold: number;
  minRepeatability: bigint;
  minDistBetweenBlobs: number;
  filterByColor: boolean;
  blobColor: number;
  filterByArea: boolean;
  minArea: number;
  maxArea: number;
  filterByCircularity: boolean;
  minCircularity: number;
  maxCircularity: number;
  filterByInertia: boolean;
  minInertiaRatio: number;
  maxInertiaRatio: number;
  filterByConvexity: boolean;
  minConvexity: number;
  maxConvexity: number;
  collectContours: boolean;
}

export interface Tonemap extends Algorithm {
  getGamma(): number;
  process(_0: Mat, _1: Mat): void;
  setGamma(_0: number): void;
}

export interface TonemapDrago extends Tonemap {
  getBias(): number;
  getSaturation(): number;
  setBias(_0: number): void;
  setSaturation(_0: number): void;
}

export interface TonemapMantiuk extends Tonemap {
  getSaturation(): number;
  getScale(): number;
  setSaturation(_0: number): void;
  setScale(_0: number): void;
}

export interface TonemapReinhard extends Tonemap {
  getColorAdaptation(): number;
  getIntensity(): number;
  getLightAdaptation(): number;
  setColorAdaptation(_0: number): void;
  setIntensity(_0: number): void;
  setLightAdaptation(_0: number): void;
}

export interface TrackerMIL extends Tracker {
}

export interface TrackerMIL_Params extends ClassHandle {
  samplerInitInRadius: number;
  samplerInitMaxNegNum: number;
  samplerSearchWinSize: number;
  samplerTrackInRadius: number;
  samplerTrackMaxPosNum: number;
  samplerTrackMaxNegNum: number;
  featureSetNumFeatures: number;
}

export interface UsacParams extends ClassHandle {
  confidence: number;
  isParallel: boolean;
  loIterations: number;
  loMethod: number;
  loSampleSize: number;
  maxIterations: number;
  neighborsSearch: number;
  randomGeneratorState: number;
  sampler: number;
  score: number;
  threshold: number;
  final_polisher: number;
  final_polisher_iterations: number;
}

export interface aruco_ArucoDetector extends Algorithm {
  detectMarkers(_0: Mat, _1: MatVector, _2: Mat, _3: MatVector): void;
  detectMarkers(_0: Mat, _1: MatVector, _2: Mat): void;
  refineDetectedMarkers(_0: Mat, _1: aruco_Board, _2: MatVector, _3: Mat, _4: MatVector, _5: Mat, _6: Mat, _7: Mat): void;
  refineDetectedMarkers(_0: Mat, _1: aruco_Board, _2: MatVector, _3: Mat, _4: MatVector, _5: Mat, _6: Mat): void;
  refineDetectedMarkers(_0: Mat, _1: aruco_Board, _2: MatVector, _3: Mat, _4: MatVector, _5: Mat): void;
  refineDetectedMarkers(_0: Mat, _1: aruco_Board, _2: MatVector, _3: Mat, _4: MatVector): void;
  setDetectorParameters(_0: aruco_DetectorParameters): void;
  setDictionary(_0: aruco_Dictionary): void;
  setRefineParameters(_0: aruco_RefineParameters): void;
}

export interface aruco_Board extends ClassHandle {
  generateImage(_0: Size, _1: Mat, _2: number, _3: number): void;
  generateImage(_0: Size, _1: Mat, _2: number): void;
  generateImage(_0: Size, _1: Mat): void;
  matchImagePoints(_0: MatVector, _1: Mat, _2: Mat, _3: Mat): void;
}

export interface aruco_CharucoBoard extends aruco_Board {
  checkCharucoCornersCollinear(_0: Mat): boolean;
  getChessboardCorners(): Point3fVector;
  getLegacyPattern(): boolean;
  setLegacyPattern(_0: boolean): void;
}

export interface aruco_CharucoDetector extends Algorithm {
  detectBoard(_0: Mat, _1: Mat, _2: Mat, _3: MatVector, _4: Mat): void;
  detectBoard(_0: Mat, _1: Mat, _2: Mat, _3: MatVector): void;
  detectBoard(_0: Mat, _1: Mat, _2: Mat): void;
  detectDiamonds(_0: Mat, _1: MatVector, _2: Mat, _3: MatVector, _4: Mat): void;
  detectDiamonds(_0: Mat, _1: MatVector, _2: Mat, _3: MatVector): void;
  detectDiamonds(_0: Mat, _1: MatVector, _2: Mat): void;
  setBoard(_0: aruco_CharucoBoard): void;
  setCharucoParameters(_0: aruco_CharucoParameters): void;
  setDetectorParameters(_0: aruco_DetectorParameters): void;
  setRefineParameters(_0: aruco_RefineParameters): void;
}

export interface aruco_CharucoParameters extends ClassHandle {
  cameraMatrix: Mat;
  distCoeffs: Mat;
  minMarkers: number;
  tryRefineMarkers: boolean;
  checkMarkers: boolean;
}

export interface aruco_DetectorParameters extends ClassHandle {
  adaptiveThreshWinSizeMin: number;
  adaptiveThreshWinSizeMax: number;
  adaptiveThreshWinSizeStep: number;
  adaptiveThreshConstant: number;
  minMarkerPerimeterRate: number;
  maxMarkerPerimeterRate: number;
  polygonalApproxAccuracyRate: number;
  minCornerDistanceRate: number;
  minDistanceToBorder: number;
  minMarkerDistanceRate: number;
  minGroupDistance: number;
  cornerRefinementMethod: number;
  cornerRefinementWinSize: number;
  relativeCornerRefinmentWinSize: number;
  cornerRefinementMaxIterations: number;
  cornerRefinementMinAccuracy: number;
  markerBorderBits: number;
  perspectiveRemovePixelPerCell: number;
  perspectiveRemoveIgnoredMarginPerCell: number;
  maxErroneousBitsInBorderRate: number;
  minOtsuStdDev: number;
  errorCorrectionRate: number;
  aprilTagQuadDecimate: number;
  aprilTagQuadSigma: number;
  aprilTagMinClusterPixels: number;
  aprilTagMaxNmaxima: number;
  aprilTagCriticalRad: number;
  aprilTagMaxLineFitMse: number;
  aprilTagMinWhiteBlackDiff: number;
  aprilTagDeglitch: number;
  detectInvertedMarker: boolean;
  useAruco3Detection: boolean;
  minSideLengthCanonicalImg: number;
  minMarkerLengthRatioOriginalImg: number;
  validBitIdThreshold: number;
}

export interface aruco_Dictionary extends ClassHandle {
  bytesList: Mat;
  markerSize: number;
  maxCorrectionBits: number;
  generateImageMarker(_0: number, _1: number, _2: Mat, _3: number): void;
  generateImageMarker(_0: number, _1: number, _2: Mat): void;
  getDistanceToId(_0: Mat, _1: number, _2: boolean): number;
  getDistanceToId(_0: Mat, _1: number): number;
  getDistanceToId1(_0: Mat, _1: number, _2: boolean, _3: number): number;
}

export interface aruco_GridBoard extends aruco_Board {
  getGridSize(): Size;
  getMarkerLength(): number;
  getMarkerSeparation(): number;
}

export interface aruco_RefineParameters extends ClassHandle {
  minRepDistance: number;
  errorCorrectionRate: number;
  checkAllOrders: boolean;
}

export interface barcode_BarcodeDetector extends GraphicalCodeDetector {
  decodeWithType(_0: Mat, _1: Mat, _2: StringVector, _3: StringVector): boolean;
  detectAndDecodeWithType(_0: Mat, _1: StringVector, _2: StringVector, _3: Mat): boolean;
  detectAndDecodeWithType(_0: Mat, _1: StringVector, _2: StringVector): boolean;
}

export interface dnn_Net extends ClassHandle {
  forward(_0: EmbindString): Mat;
  forward(): Mat;
  forward1(_0: MatVector, _1: EmbindString): void;
  forward1(_0: MatVector): void;
  forward2(_0: MatVector, _1: any): void;
  getUnconnectedOutLayersNames(): StringVector;
  setInput(_0: Mat, _1: EmbindString, _2: number, _3: Scalar): void;
  setInput(_0: Mat, _1: EmbindString, _2: number): void;
  setInput(_0: Mat, _1: EmbindString): void;
  setInput(_0: Mat): void;
  setPreferableBackend(_0: number): void;
}

export interface mcc_CChecker extends Algorithm {
  getBox(): Point2fVector;
  getCenter(): Point2f;
  getChartsRGB(_0: boolean): Mat;
  getChartsRGB(): Mat;
  getChartsYCbCr(): Mat;
  getColorCharts(): Point2fVector;
  getCost(): number;
  setBox(_0: Point2fVector): void;
  setCenter(_0: Point2f): void;
  setChartsRGB(_0: Mat): void;
  setChartsYCbCr(_0: Mat): void;
  setCost(_0: number): void;
  getTarget(): mcc_ColorChart;
  setTarget(_0: mcc_ColorChart): void;
}

export interface mcc_CCheckerDetector extends Algorithm {
  getBestColorChecker(): mcc_CChecker | null;
  getRefColors(): Mat;
  getUseDnnModel(): boolean;
  process(_0: Mat, _1: number): boolean;
  process(_0: Mat): boolean;
  processWithROI(_0: Mat, _1: RectVector, _2: number): boolean;
  processWithROI(_0: Mat, _1: RectVector): boolean;
  setUseDnnModel(_0: boolean): void;
  setDetectionParams(_0: mcc_DetectorParametersMCC): void;
  getColorChartType(): mcc_ColorChart;
  setColorChartType(_0: mcc_ColorChart): void;
}

export interface mcc_DetectorParametersMCC extends ClassHandle {
  adaptiveThreshWinSizeMin: number;
  adaptiveThreshWinSizeMax: number;
  adaptiveThreshWinSizeStep: number;
  adaptiveThreshConstant: number;
  minContoursAreaRate: number;
  minContoursArea: number;
  confidenceThreshold: number;
  minContourSolidity: number;
  findCandidatesApproxPolyDPEpsMultiplier: number;
  borderWidth: number;
  B0factor: number;
  maxError: number;
  minContourPointsAllowed: number;
  minContourLengthAllowed: number;
  minInterContourDistance: number;
  minInterCheckerDistance: number;
  minImageSize: number;
  minGroupSize: number;
}

export interface segmentation_IntelligentScissorsMB extends ClassHandle {
  applyImage(_0: Mat): segmentation_IntelligentScissorsMB;
  applyImageFeatures(_0: Mat, _1: Mat, _2: Mat, _3: Mat): segmentation_IntelligentScissorsMB;
  applyImageFeatures(_0: Mat, _1: Mat, _2: Mat): segmentation_IntelligentScissorsMB;
  buildMap(_0: Point): void;
  getContour(_0: Point, _1: Mat, _2: boolean): void;
  getContour(_0: Point, _1: Mat): void;
  setEdgeFeatureCannyParameters(_0: number, _1: number, _2: number, _3: boolean): segmentation_IntelligentScissorsMB;
  setEdgeFeatureCannyParameters(_0: number, _1: number, _2: number): segmentation_IntelligentScissorsMB;
  setEdgeFeatureCannyParameters(_0: number, _1: number): segmentation_IntelligentScissorsMB;
  setEdgeFeatureZeroCrossingParameters(_0: number): segmentation_IntelligentScissorsMB;
  setEdgeFeatureZeroCrossingParameters(): segmentation_IntelligentScissorsMB;
  setGradientMagnitudeMaxLimit(_0: number): segmentation_IntelligentScissorsMB;
  setGradientMagnitudeMaxLimit(): segmentation_IntelligentScissorsMB;
  setWeights(_0: number, _1: number, _2: number): segmentation_IntelligentScissorsMB;
}

export interface ANNIndex_DistanceValue<T extends number> {
  value: T;
}
export type ANNIndex_Distance = ANNIndex_DistanceValue<0>|ANNIndex_DistanceValue<1>|ANNIndex_DistanceValue<2>|ANNIndex_DistanceValue<3>|ANNIndex_DistanceValue<4>;

export interface AccessFlagValue<T extends number> {
  value: T;
}
export type AccessFlag = AccessFlagValue<16777216>|AccessFlagValue<33554432>|AccessFlagValue<50331648>|AccessFlagValue<50331648>|AccessFlagValue<67108864>;

export interface AdaptiveThresholdTypesValue<T extends number> {
  value: T;
}
export type AdaptiveThresholdTypes = AdaptiveThresholdTypesValue<0>|AdaptiveThresholdTypesValue<1>;

export interface AlgorithmHintValue<T extends number> {
  value: T;
}
export type AlgorithmHint = AlgorithmHintValue<0>|AlgorithmHintValue<1>|AlgorithmHintValue<2>;

export interface AlphaCompositeOperationsValue<T extends number> {
  value: T;
}
export type AlphaCompositeOperations = AlphaCompositeOperationsValue<0>|AlphaCompositeOperationsValue<1>|AlphaCompositeOperationsValue<2>|AlphaCompositeOperationsValue<3>|AlphaCompositeOperationsValue<4>|AlphaCompositeOperationsValue<5>|AlphaCompositeOperationsValue<6>|AlphaCompositeOperationsValue<7>|AlphaCompositeOperationsValue<8>|AlphaCompositeOperationsValue<9>|AlphaCompositeOperationsValue<10>|AlphaCompositeOperationsValue<11>|AlphaCompositeOperationsValue<12>;

export interface BorderTypesValue<T extends number> {
  value: T;
}
export type BorderTypes = BorderTypesValue<0>|BorderTypesValue<1>|BorderTypesValue<2>|BorderTypesValue<3>|BorderTypesValue<4>|BorderTypesValue<5>|BorderTypesValue<4>|BorderTypesValue<4>|BorderTypesValue<16>;

export interface CameraModelValue<T extends number> {
  value: T;
}
export type CameraModel = CameraModelValue<0>|CameraModelValue<1>;

export interface CirclesGridFinderParameters_GridTypeValue<T extends number> {
  value: T;
}
export type CirclesGridFinderParameters_GridType = CirclesGridFinderParameters_GridTypeValue<0>|CirclesGridFinderParameters_GridTypeValue<1>;

export interface CmpTypesValue<T extends number> {
  value: T;
}
export type CmpTypes = CmpTypesValue<0>|CmpTypesValue<1>|CmpTypesValue<2>|CmpTypesValue<3>|CmpTypesValue<4>|CmpTypesValue<5>;

export interface ColorConversionCodesValue<T extends number> {
  value: T;
}
export type ColorConversionCodes = ColorConversionCodesValue<0>|ColorConversionCodesValue<0>|ColorConversionCodesValue<1>|ColorConversionCodesValue<1>|ColorConversionCodesValue<2>|ColorConversionCodesValue<2>|ColorConversionCodesValue<3>|ColorConversionCodesValue<3>|ColorConversionCodesValue<4>|ColorConversionCodesValue<4>|ColorConversionCodesValue<5>|ColorConversionCodesValue<5>|ColorConversionCodesValue<6>|ColorConversionCodesValue<7>|ColorConversionCodesValue<8>|ColorConversionCodesValue<8>|ColorConversionCodesValue<9>|ColorConversionCodesValue<9>|ColorConversionCodesValue<10>|ColorConversionCodesValue<11>|ColorConversionCodesValue<12>|ColorConversionCodesValue<13>|ColorConversionCodesValue<14>|ColorConversionCodesValue<15>|ColorConversionCodesValue<16>|ColorConversionCodesValue<17>|ColorConversionCodesValue<18>|ColorConversionCodesValue<19>|ColorConversionCodesValue<20>|ColorConversionCodesValue<21>|ColorConversionCodesValue<22>|ColorConversionCodesValue<23>|ColorConversionCodesValue<24>|ColorConversionCodesValue<25>|ColorConversionCodesValue<26>|ColorConversionCodesValue<27>|ColorConversionCodesValue<28>|ColorConversionCodesValue<29>|ColorConversionCodesValue<30>|ColorConversionCodesValue<31>|ColorConversionCodesValue<32>|ColorConversionCodesValue<33>|ColorConversionCodesValue<34>|ColorConversionCodesValue<35>|ColorConversionCodesValue<36>|ColorConversionCodesValue<37>|ColorConversionCodesValue<38>|ColorConversionCodesValue<39>|ColorConversionCodesValue<40>|ColorConversionCodesValue<41>|ColorConversionCodesValue<44>|ColorConversionCodesValue<45>|ColorConversionCodesValue<50>|ColorConversionCodesValue<51>|ColorConversionCodesValue<52>|ColorConversionCodesValue<53>|ColorConversionCodesValue<54>|ColorConversionCodesValue<55>|ColorConversionCodesValue<56>|ColorConversionCodesValue<57>|ColorConversionCodesValue<58>|ColorConversionCodesValue<59>|ColorConversionCodesValue<60>|ColorConversionCodesValue<61>|ColorConversionCodesValue<66>|ColorConversionCodesValue<67>|ColorConversionCodesValue<68>|ColorConversionCodesValue<69>|ColorConversionCodesValue<70>|ColorConversionCodesValue<71>|ColorConversionCodesValue<72>|ColorConversionCodesValue<73>|ColorConversionCodesValue<74>|ColorConversionCodesValue<75>|ColorConversionCodesValue<76>|ColorConversionCodesValue<77>|ColorConversionCodesValue<78>|ColorConversionCodesValue<79>|ColorConversionCodesValue<80>|ColorConversionCodesValue<81>|ColorConversionCodesValue<82>|ColorConversionCodesValue<83>|ColorConversionCodesValue<84>|ColorConversionCodesValue<85>|ColorConversionCodesValue<90>|ColorConversionCodesValue<91>|ColorConversionCodesValue<92>|ColorConversionCodesValue<93>|ColorConversionCodesValue<92>|ColorConversionCodesValue<93>|ColorConversionCodesValue<94>|ColorConversionCodesValue<95>|ColorConversionCodesValue<96>|ColorConversionCodesValue<97>|ColorConversionCodesValue<96>|ColorConversionCodesValue<97>|ColorConversionCodesValue<98>|ColorConversionCodesValue<99>|ColorConversionCodesValue<100>|ColorConversionCodesValue<101>|ColorConversionCodesValue<100>|ColorConversionCodesValue<101>|ColorConversionCodesValue<98>|ColorConversionCodesValue<99>|ColorConversionCodesValue<102>|ColorConversionCodesValue<103>|ColorConversionCodesValue<104>|ColorConversionCodesValue<105>|ColorConversionCodesValue<104>|ColorConversionCodesValue<105>|ColorConversionCodesValue<102>|ColorConversionCodesValue<103>|ColorConversionCodesValue<106>|ColorConversionCodesValue<106>|ColorConversionCodesValue<106>|ColorConversionCodesValue<106>|ColorConversionCodesValue<106>|ColorConversionCodesValue<106>|ColorConversionCodesValue<106>|ColorConversionCodesValue<106>|ColorConversionCodesValue<107>|ColorConversionCodesValue<108>|ColorConversionCodesValue<107>|ColorConversionCodesValue<108>|ColorConversionCodesValue<107>|ColorConversionCodesValue<108>|ColorConversionCodesValue<111>|ColorConversionCodesValue<112>|ColorConversionCodesValue<111>|ColorConversionCodesValue<112>|ColorConversionCodesValue<111>|ColorConversionCodesValue<112>|ColorConversionCodesValue<115>|ColorConversionCodesValue<116>|ColorConversionCodesValue<117>|ColorConversionCodesValue<118>|ColorConversionCodesValue<115>|ColorConversionCodesValue<116>|ColorConversionCodesValue<115>|ColorConversionCodesValue<116>|ColorConversionCodesValue<119>|ColorConversionCodesValue<120>|ColorConversionCodesValue<121>|ColorConversionCodesValue<122>|ColorConversionCodesValue<119>|ColorConversionCodesValue<120>|ColorConversionCodesValue<119>|ColorConversionCodesValue<120>|ColorConversionCodesValue<123>|ColorConversionCodesValue<124>|ColorConversionCodesValue<123>|ColorConversionCodesValue<123>|ColorConversionCodesValue<124>|ColorConversionCodesValue<124>|ColorConversionCodesValue<124>|ColorConversionCodesValue<125>|ColorConversionCodesValue<126>|ColorConversionCodesValue<127>|ColorConversionCodesValue<128>|ColorConversionCodesValue<127>|ColorConversionCodesValue<128>|ColorConversionCodesValue<129>|ColorConversionCodesValue<130>|ColorConversionCodesValue<129>|ColorConversionCodesValue<130>|ColorConversionCodesValue<131>|ColorConversionCodesValue<132>|ColorConversionCodesValue<133>|ColorConversionCodesValue<134>|ColorConversionCodesValue<46>|ColorConversionCodesValue<47>|ColorConversionCodesValue<48>|ColorConversionCodesValue<49>|ColorConversionCodesValue<46>|ColorConversionCodesValue<47>|ColorConversionCodesValue<48>|ColorConversionCodesValue<49>|ColorConversionCodesValue<48>|ColorConversionCodesValue<49>|ColorConversionCodesValue<46>|ColorConversionCodesValue<47>|ColorConversionCodesValue<48>|ColorConversionCodesValue<49>|ColorConversionCodesValue<46>|ColorConversionCodesValue<47>|ColorConversionCodesValue<86>|ColorConversionCodesValue<87>|ColorConversionCodesValue<88>|ColorConversionCodesValue<89>|ColorConversionCodesValue<86>|ColorConversionCodesValue<87>|ColorConversionCodesValue<88>|ColorConversionCodesValue<89>|ColorConversionCodesValue<62>|ColorConversionCodesValue<63>|ColorConversionCodesValue<64>|ColorConversionCodesValue<65>|ColorConversionCodesValue<62>|ColorConversionCodesValue<63>|ColorConversionCodesValue<64>|ColorConversionCodesValue<65>|ColorConversionCodesValue<64>|ColorConversionCodesValue<65>|ColorConversionCodesValue<62>|ColorConversionCodesValue<63>|ColorConversionCodesValue<64>|ColorConversionCodesValue<65>|ColorConversionCodesValue<62>|ColorConversionCodesValue<63>|ColorConversionCodesValue<135>|ColorConversionCodesValue<136>|ColorConversionCodesValue<137>|ColorConversionCodesValue<138>|ColorConversionCodesValue<135>|ColorConversionCodesValue<136>|ColorConversionCodesValue<137>|ColorConversionCodesValue<138>|ColorConversionCodesValue<137>|ColorConversionCodesValue<138>|ColorConversionCodesValue<135>|ColorConversionCodesValue<136>|ColorConversionCodesValue<137>|ColorConversionCodesValue<138>|ColorConversionCodesValue<135>|ColorConversionCodesValue<136>|ColorConversionCodesValue<139>|ColorConversionCodesValue<140>|ColorConversionCodesValue<141>|ColorConversionCodesValue<142>|ColorConversionCodesValue<139>|ColorConversionCodesValue<140>|ColorConversionCodesValue<141>|ColorConversionCodesValue<142>|ColorConversionCodesValue<141>|ColorConversionCodesValue<142>|ColorConversionCodesValue<139>|ColorConversionCodesValue<140>|ColorConversionCodesValue<141>|ColorConversionCodesValue<142>|ColorConversionCodesValue<139>|ColorConversionCodesValue<140>|ColorConversionCodesValue<143>|ColorConversionCodesValue<144>|ColorConversionCodesValue<143>|ColorConversionCodesValue<144>|ColorConversionCodesValue<143>|ColorConversionCodesValue<144>|ColorConversionCodesValue<145>|ColorConversionCodesValue<146>|ColorConversionCodesValue<145>|ColorConversionCodesValue<146>|ColorConversionCodesValue<145>|ColorConversionCodesValue<146>|ColorConversionCodesValue<147>|ColorConversionCodesValue<148>|ColorConversionCodesValue<149>|ColorConversionCodesValue<150>|ColorConversionCodesValue<147>|ColorConversionCodesValue<148>|ColorConversionCodesValue<147>|ColorConversionCodesValue<148>|ColorConversionCodesValue<151>|ColorConversionCodesValue<152>|ColorConversionCodesValue<153>|ColorConversionCodesValue<154>|ColorConversionCodesValue<151>|ColorConversionCodesValue<152>|ColorConversionCodesValue<151>|ColorConversionCodesValue<152>|ColorConversionCodesValue<155>|ColorConversionCodesValue<156>|ColorConversionCodesValue<157>|ColorConversionCodesValue<158>|ColorConversionCodesValue<159>;

export interface ColormapTypesValue<T extends number> {
  value: T;
}
export type ColormapTypes = ColormapTypesValue<0>|ColormapTypesValue<1>|ColormapTypesValue<2>|ColormapTypesValue<3>|ColormapTypesValue<4>|ColormapTypesValue<5>|ColormapTypesValue<6>|ColormapTypesValue<7>|ColormapTypesValue<8>|ColormapTypesValue<9>|ColormapTypesValue<10>|ColormapTypesValue<11>|ColormapTypesValue<12>|ColormapTypesValue<13>|ColormapTypesValue<14>|ColormapTypesValue<15>|ColormapTypesValue<16>|ColormapTypesValue<17>|ColormapTypesValue<18>|ColormapTypesValue<19>|ColormapTypesValue<20>|ColormapTypesValue<21>;

export interface ConnectedComponentsAlgorithmsTypesValue<T extends number> {
  value: T;
}
export type ConnectedComponentsAlgorithmsTypes = ConnectedComponentsAlgorithmsTypesValue<-1>|ConnectedComponentsAlgorithmsTypesValue<0>|ConnectedComponentsAlgorithmsTypesValue<1>|ConnectedComponentsAlgorithmsTypesValue<2>|ConnectedComponentsAlgorithmsTypesValue<3>|ConnectedComponentsAlgorithmsTypesValue<4>|ConnectedComponentsAlgorithmsTypesValue<5>;

export interface ConnectedComponentsTypesValue<T extends number> {
  value: T;
}
export type ConnectedComponentsTypes = ConnectedComponentsTypesValue<0>|ConnectedComponentsTypesValue<1>|ConnectedComponentsTypesValue<2>|ConnectedComponentsTypesValue<3>|ConnectedComponentsTypesValue<4>|ConnectedComponentsTypesValue<5>;

export interface ContourApproximationModesValue<T extends number> {
  value: T;
}
export type ContourApproximationModes = ContourApproximationModesValue<0>|ContourApproximationModesValue<1>|ContourApproximationModesValue<2>|ContourApproximationModesValue<3>|ContourApproximationModesValue<4>|ContourApproximationModesValue<5>;

export interface CovarFlagsValue<T extends number> {
  value: T;
}
export type CovarFlags = CovarFlagsValue<0>|CovarFlagsValue<1>|CovarFlagsValue<2>|CovarFlagsValue<4>|CovarFlagsValue<8>|CovarFlagsValue<16>;

export interface DataLayoutValue<T extends number> {
  value: T;
}
export type DataLayout = DataLayoutValue<0>|DataLayoutValue<1>|DataLayoutValue<2>|DataLayoutValue<3>|DataLayoutValue<4>|DataLayoutValue<5>|DataLayoutValue<6>|DataLayoutValue<7>|DataLayoutValue<0>|DataLayoutValue<1>|DataLayoutValue<2>|DataLayoutValue<3>|DataLayoutValue<4>|DataLayoutValue<5>|DataLayoutValue<6>|DataLayoutValue<7>;

export interface DecompTypesValue<T extends number> {
  value: T;
}
export type DecompTypes = DecompTypesValue<0>|DecompTypesValue<1>|DecompTypesValue<2>|DecompTypesValue<3>|DecompTypesValue<4>|DecompTypesValue<16>;

export interface DescriptorMatcher_MatcherTypeValue<T extends number> {
  value: T;
}
export type DescriptorMatcher_MatcherType = DescriptorMatcher_MatcherTypeValue<1>|DescriptorMatcher_MatcherTypeValue<2>|DescriptorMatcher_MatcherTypeValue<3>|DescriptorMatcher_MatcherTypeValue<4>|DescriptorMatcher_MatcherTypeValue<5>|DescriptorMatcher_MatcherTypeValue<6>;

export interface DftFlagsValue<T extends number> {
  value: T;
}
export type DftFlags = DftFlagsValue<1>|DftFlagsValue<2>|DftFlagsValue<4>|DftFlagsValue<16>|DftFlagsValue<32>|DftFlagsValue<64>|DftFlagsValue<1>|DftFlagsValue<4>;

export interface DistanceTransformLabelTypesValue<T extends number> {
  value: T;
}
export type DistanceTransformLabelTypes = DistanceTransformLabelTypesValue<0>|DistanceTransformLabelTypesValue<1>;

export interface DistanceTransformMasksValue<T extends number> {
  value: T;
}
export type DistanceTransformMasks = DistanceTransformMasksValue<3>|DistanceTransformMasksValue<5>|DistanceTransformMasksValue<0>;

export interface DistanceTypesValue<T extends number> {
  value: T;
}
export type DistanceTypes = DistanceTypesValue<-1>|DistanceTypesValue<1>|DistanceTypesValue<2>|DistanceTypesValue<3>|DistanceTypesValue<4>|DistanceTypesValue<5>|DistanceTypesValue<6>|DistanceTypesValue<7>;

export interface DrawMatchesFlagsValue<T extends number> {
  value: T;
}
export type DrawMatchesFlags = DrawMatchesFlagsValue<0>|DrawMatchesFlagsValue<1>|DrawMatchesFlagsValue<2>|DrawMatchesFlagsValue<4>;

export interface FaceRecognizerSF_DisTypeValue<T extends number> {
  value: T;
}
export type FaceRecognizerSF_DisType = FaceRecognizerSF_DisTypeValue<0>|FaceRecognizerSF_DisTypeValue<1>;

export interface FastFeatureDetector_DetectorTypeValue<T extends number> {
  value: T;
}
export type FastFeatureDetector_DetectorType = FastFeatureDetector_DetectorTypeValue<0>|FastFeatureDetector_DetectorTypeValue<1>|FastFeatureDetector_DetectorTypeValue<2>;

export interface FileStorage_ModeValue<T extends number> {
  value: T;
}
export type FileStorage_Mode = FileStorage_ModeValue<0>|FileStorage_ModeValue<1>|FileStorage_ModeValue<2>|FileStorage_ModeValue<4>|FileStorage_ModeValue<56>|FileStorage_ModeValue<0>|FileStorage_ModeValue<8>|FileStorage_ModeValue<16>|FileStorage_ModeValue<24>|FileStorage_ModeValue<32>|FileStorage_ModeValue<64>|FileStorage_ModeValue<65>;

export interface FileStorage_StateValue<T extends number> {
  value: T;
}
export type FileStorage_State = FileStorage_StateValue<0>|FileStorage_StateValue<1>|FileStorage_StateValue<2>|FileStorage_StateValue<4>;

export interface FloodFillFlagsValue<T extends number> {
  value: T;
}
export type FloodFillFlags = FloodFillFlagsValue<65536>|FloodFillFlagsValue<131072>;

export interface Formatter_FormatTypeValue<T extends number> {
  value: T;
}
export type Formatter_FormatType = Formatter_FormatTypeValue<0>|Formatter_FormatTypeValue<1>|Formatter_FormatTypeValue<2>|Formatter_FormatTypeValue<3>|Formatter_FormatTypeValue<4>|Formatter_FormatTypeValue<5>;

export interface GemmFlagsValue<T extends number> {
  value: T;
}
export type GemmFlags = GemmFlagsValue<1>|GemmFlagsValue<2>|GemmFlagsValue<4>;

export interface GrabCutClassesValue<T extends number> {
  value: T;
}
export type GrabCutClasses = GrabCutClassesValue<0>|GrabCutClassesValue<1>|GrabCutClassesValue<2>|GrabCutClassesValue<3>;

export interface GrabCutModesValue<T extends number> {
  value: T;
}
export type GrabCutModes = GrabCutModesValue<0>|GrabCutModesValue<1>|GrabCutModesValue<2>|GrabCutModesValue<3>;

export interface HandEyeCalibrationMethodValue<T extends number> {
  value: T;
}
export type HandEyeCalibrationMethod = HandEyeCalibrationMethodValue<0>|HandEyeCalibrationMethodValue<1>|HandEyeCalibrationMethodValue<2>|HandEyeCalibrationMethodValue<3>|HandEyeCalibrationMethodValue<4>;

export interface HersheyFontsValue<T extends number> {
  value: T;
}
export type HersheyFonts = HersheyFontsValue<0>|HersheyFontsValue<1>|HersheyFontsValue<2>|HersheyFontsValue<3>|HersheyFontsValue<4>|HersheyFontsValue<5>|HersheyFontsValue<6>|HersheyFontsValue<7>|HersheyFontsValue<16>;

export interface HistCompMethodsValue<T extends number> {
  value: T;
}
export type HistCompMethods = HistCompMethodsValue<0>|HistCompMethodsValue<1>|HistCompMethodsValue<2>|HistCompMethodsValue<3>|HistCompMethodsValue<3>|HistCompMethodsValue<4>|HistCompMethodsValue<5>;

export interface HoughModesValue<T extends number> {
  value: T;
}
export type HoughModes = HoughModesValue<0>|HoughModesValue<1>|HoughModesValue<2>|HoughModesValue<3>|HoughModesValue<4>;

export interface InterpolationFlagsValue<T extends number> {
  value: T;
}
export type InterpolationFlags = InterpolationFlagsValue<0>|InterpolationFlagsValue<1>|InterpolationFlagsValue<2>|InterpolationFlagsValue<3>|InterpolationFlagsValue<4>|InterpolationFlagsValue<5>|InterpolationFlagsValue<6>|InterpolationFlagsValue<7>|InterpolationFlagsValue<8>|InterpolationFlagsValue<16>|InterpolationFlagsValue<32>;

export interface InterpolationMasksValue<T extends number> {
  value: T;
}
export type InterpolationMasks = InterpolationMasksValue<5>|InterpolationMasksValue<10>|InterpolationMasksValue<32>|InterpolationMasksValue<1024>;

export interface KmeansFlagsValue<T extends number> {
  value: T;
}
export type KmeansFlags = KmeansFlagsValue<0>|KmeansFlagsValue<2>|KmeansFlagsValue<1>;

export interface LightGlueNormalizationValue<T extends number> {
  value: T;
}
export type LightGlueNormalization = LightGlueNormalizationValue<0>|LightGlueNormalizationValue<1>;

export interface LightGlueTypeValue<T extends number> {
  value: T;
}
export type LightGlueType = LightGlueTypeValue<0>|LightGlueTypeValue<1>;

export interface LineSegmentDetectorModesValue<T extends number> {
  value: T;
}
export type LineSegmentDetectorModes = LineSegmentDetectorModesValue<0>|LineSegmentDetectorModesValue<1>|LineSegmentDetectorModesValue<2>;

export interface LineTypesValue<T extends number> {
  value: T;
}
export type LineTypes = LineTypesValue<-1>|LineTypesValue<4>|LineTypesValue<8>|LineTypesValue<16>;

export interface LocalOptimMethodValue<T extends number> {
  value: T;
}
export type LocalOptimMethod = LocalOptimMethodValue<0>|LocalOptimMethodValue<1>|LocalOptimMethodValue<2>|LocalOptimMethodValue<3>|LocalOptimMethodValue<4>;

export interface MSTAlgorithmValue<T extends number> {
  value: T;
}
export type MSTAlgorithm = MSTAlgorithmValue<0>|MSTAlgorithmValue<1>;

export interface MarkerTypesValue<T extends number> {
  value: T;
}
export type MarkerTypes = MarkerTypesValue<0>|MarkerTypesValue<1>|MarkerTypesValue<2>|MarkerTypesValue<3>|MarkerTypesValue<4>|MarkerTypesValue<5>|MarkerTypesValue<6>;

export interface MatrixTypeValue<T extends number> {
  value: T;
}
export type MatrixType = MatrixTypeValue<0>|MatrixTypeValue<1>|MatrixTypeValue<2>;

export interface MorphShapesValue<T extends number> {
  value: T;
}
export type MorphShapes = MorphShapesValue<0>|MorphShapesValue<1>|MorphShapesValue<2>|MorphShapesValue<3>;

export interface MorphTypesValue<T extends number> {
  value: T;
}
export type MorphTypes = MorphTypesValue<0>|MorphTypesValue<1>|MorphTypesValue<2>|MorphTypesValue<3>|MorphTypesValue<4>|MorphTypesValue<5>|MorphTypesValue<6>|MorphTypesValue<7>;

export interface NeighborSearchMethodValue<T extends number> {
  value: T;
}
export type NeighborSearchMethod = NeighborSearchMethodValue<0>|NeighborSearchMethodValue<1>|NeighborSearchMethodValue<2>;

export interface NormTypesValue<T extends number> {
  value: T;
}
export type NormTypes = NormTypesValue<1>|NormTypesValue<2>|NormTypesValue<4>|NormTypesValue<5>|NormTypesValue<6>|NormTypesValue<7>|NormTypesValue<7>|NormTypesValue<8>|NormTypesValue<32>;

export interface ORB_ScoreTypeValue<T extends number> {
  value: T;
}
export type ORB_ScoreType = ORB_ScoreTypeValue<0>|ORB_ScoreTypeValue<1>;

export interface PCA_FlagsValue<T extends number> {
  value: T;
}
export type PCA_Flags = PCA_FlagsValue<0>|PCA_FlagsValue<1>|PCA_FlagsValue<2>;

export interface ParamValue<T extends number> {
  value: T;
}
export type Param = ParamValue<0>|ParamValue<1>|ParamValue<2>|ParamValue<3>|ParamValue<4>|ParamValue<5>|ParamValue<6>|ParamValue<7>|ParamValue<8>|ParamValue<9>|ParamValue<11>|ParamValue<12>;

export interface PolishingMethodValue<T extends number> {
  value: T;
}
export type PolishingMethod = PolishingMethodValue<0>|PolishingMethodValue<1>|PolishingMethodValue<2>|PolishingMethodValue<3>;

export interface PutTextFlagsValue<T extends number> {
  value: T;
}
export type PutTextFlags = PutTextFlagsValue<0>|PutTextFlagsValue<1>|PutTextFlagsValue<2>|PutTextFlagsValue<3>|PutTextFlagsValue<0>|PutTextFlagsValue<32>|PutTextFlagsValue<128>;

export interface QRCodeEncoder_CorrectionLevelValue<T extends number> {
  value: T;
}
export type QRCodeEncoder_CorrectionLevel = QRCodeEncoder_CorrectionLevelValue<0>|QRCodeEncoder_CorrectionLevelValue<1>|QRCodeEncoder_CorrectionLevelValue<2>|QRCodeEncoder_CorrectionLevelValue<3>;

export interface QRCodeEncoder_ECIEncodingsValue<T extends number> {
  value: T;
}
export type QRCodeEncoder_ECIEncodings = QRCodeEncoder_ECIEncodingsValue<20>|QRCodeEncoder_ECIEncodingsValue<26>;

export interface QRCodeEncoder_EncodeModeValue<T extends number> {
  value: T;
}
export type QRCodeEncoder_EncodeMode = QRCodeEncoder_EncodeModeValue<-1>|QRCodeEncoder_EncodeModeValue<1>|QRCodeEncoder_EncodeModeValue<2>|QRCodeEncoder_EncodeModeValue<4>|QRCodeEncoder_EncodeModeValue<7>|QRCodeEncoder_EncodeModeValue<8>|QRCodeEncoder_EncodeModeValue<3>;

export interface QuatAssumeTypeValue<T extends number> {
  value: T;
}
export type QuatAssumeType = QuatAssumeTypeValue<0>|QuatAssumeTypeValue<1>;

export interface QuatEnum_EulerAnglesTypeValue<T extends number> {
  value: T;
}
export type QuatEnum_EulerAnglesType = QuatEnum_EulerAnglesTypeValue<0>|QuatEnum_EulerAnglesTypeValue<1>|QuatEnum_EulerAnglesTypeValue<2>|QuatEnum_EulerAnglesTypeValue<3>|QuatEnum_EulerAnglesTypeValue<4>|QuatEnum_EulerAnglesTypeValue<5>|QuatEnum_EulerAnglesTypeValue<6>|QuatEnum_EulerAnglesTypeValue<7>|QuatEnum_EulerAnglesTypeValue<8>|QuatEnum_EulerAnglesTypeValue<9>|QuatEnum_EulerAnglesTypeValue<10>|QuatEnum_EulerAnglesTypeValue<11>|QuatEnum_EulerAnglesTypeValue<12>|QuatEnum_EulerAnglesTypeValue<13>|QuatEnum_EulerAnglesTypeValue<14>|QuatEnum_EulerAnglesTypeValue<15>|QuatEnum_EulerAnglesTypeValue<16>|QuatEnum_EulerAnglesTypeValue<17>|QuatEnum_EulerAnglesTypeValue<18>|QuatEnum_EulerAnglesTypeValue<19>|QuatEnum_EulerAnglesTypeValue<20>|QuatEnum_EulerAnglesTypeValue<21>|QuatEnum_EulerAnglesTypeValue<22>|QuatEnum_EulerAnglesTypeValue<23>|QuatEnum_EulerAnglesTypeValue<24>;

export interface RectanglesIntersectTypesValue<T extends number> {
  value: T;
}
export type RectanglesIntersectTypes = RectanglesIntersectTypesValue<0>|RectanglesIntersectTypesValue<1>|RectanglesIntersectTypesValue<2>;

export interface ReduceTypesValue<T extends number> {
  value: T;
}
export type ReduceTypes = ReduceTypesValue<0>|ReduceTypesValue<1>|ReduceTypesValue<2>|ReduceTypesValue<3>|ReduceTypesValue<4>|ReduceTypesValue<5>|ReduceTypesValue<6>|ReduceTypesValue<7>|ReduceTypesValue<8>|ReduceTypesValue<9>;

export interface RetrievalModesValue<T extends number> {
  value: T;
}
export type RetrievalModes = RetrievalModesValue<0>|RetrievalModesValue<1>|RetrievalModesValue<2>|RetrievalModesValue<3>|RetrievalModesValue<4>;

export interface RobotWorldHandEyeCalibrationMethodValue<T extends number> {
  value: T;
}
export type RobotWorldHandEyeCalibrationMethod = RobotWorldHandEyeCalibrationMethodValue<0>|RobotWorldHandEyeCalibrationMethodValue<1>;

export interface RotateFlagsValue<T extends number> {
  value: T;
}
export type RotateFlags = RotateFlagsValue<0>|RotateFlagsValue<1>|RotateFlagsValue<2>;

export interface SVD_FlagsValue<T extends number> {
  value: T;
}
export type SVD_Flags = SVD_FlagsValue<1>|SVD_FlagsValue<2>|SVD_FlagsValue<4>;

export interface SacMethodValue<T extends number> {
  value: T;
}
export type SacMethod = SacMethodValue<0>;

export interface SacModelTypeValue<T extends number> {
  value: T;
}
export type SacModelType = SacModelTypeValue<0>|SacModelTypeValue<1>;

export interface SamplingMethodValue<T extends number> {
  value: T;
}
export type SamplingMethod = SamplingMethodValue<0>|SamplingMethodValue<1>|SamplingMethodValue<2>|SamplingMethodValue<3>;

export interface ScoreMethodValue<T extends number> {
  value: T;
}
export type ScoreMethod = ScoreMethodValue<0>|ScoreMethodValue<1>|ScoreMethodValue<2>|ScoreMethodValue<3>;

export interface SeamlessCloneFlagsValue<T extends number> {
  value: T;
}
export type SeamlessCloneFlags = SeamlessCloneFlagsValue<1>|SeamlessCloneFlagsValue<2>|SeamlessCloneFlagsValue<3>|SeamlessCloneFlagsValue<9>|SeamlessCloneFlagsValue<10>|SeamlessCloneFlagsValue<11>;

export interface ShapeMatchModesValue<T extends number> {
  value: T;
}
export type ShapeMatchModes = ShapeMatchModesValue<1>|ShapeMatchModesValue<2>|ShapeMatchModesValue<3>;

export interface SolveLPResultValue<T extends number> {
  value: T;
}
export type SolveLPResult = SolveLPResultValue<-3>|SolveLPResultValue<-2>|SolveLPResultValue<-1>|SolveLPResultValue<0>|SolveLPResultValue<1>;

export interface SolvePnPMethodValue<T extends number> {
  value: T;
}
export type SolvePnPMethod = SolvePnPMethodValue<0>|SolvePnPMethodValue<1>|SolvePnPMethodValue<2>|SolvePnPMethodValue<3>|SolvePnPMethodValue<4>|SolvePnPMethodValue<5>|SolvePnPMethodValue<6>|SolvePnPMethodValue<7>;

export interface SortFlagsValue<T extends number> {
  value: T;
}
export type SortFlags = SortFlagsValue<0>|SortFlagsValue<1>|SortFlagsValue<0>|SortFlagsValue<16>;

export interface SpecialFilterValue<T extends number> {
  value: T;
}
export type SpecialFilter = SpecialFilterValue<-1>;

export interface TemplateMatchModesValue<T extends number> {
  value: T;
}
export type TemplateMatchModes = TemplateMatchModesValue<0>|TemplateMatchModesValue<1>|TemplateMatchModesValue<2>|TemplateMatchModesValue<3>|TemplateMatchModesValue<4>|TemplateMatchModesValue<5>;

export interface TermCriteria_TypeValue<T extends number> {
  value: T;
}
export type TermCriteria_Type = TermCriteria_TypeValue<1>|TermCriteria_TypeValue<1>|TermCriteria_TypeValue<2>;

export interface ThresholdTypesValue<T extends number> {
  value: T;
}
export type ThresholdTypes = ThresholdTypesValue<0>|ThresholdTypesValue<1>|ThresholdTypesValue<2>|ThresholdTypesValue<3>|ThresholdTypesValue<4>|ThresholdTypesValue<7>|ThresholdTypesValue<8>|ThresholdTypesValue<16>|ThresholdTypesValue<128>;

export interface UMatData_MemoryFlagValue<T extends number> {
  value: T;
}
export type UMatData_MemoryFlag = UMatData_MemoryFlagValue<1>|UMatData_MemoryFlagValue<2>|UMatData_MemoryFlagValue<4>|UMatData_MemoryFlagValue<8>|UMatData_MemoryFlagValue<24>|UMatData_MemoryFlagValue<32>|UMatData_MemoryFlagValue<64>|UMatData_MemoryFlagValue<128>;

export interface UMatUsageFlagsValue<T extends number> {
  value: T;
}
export type UMatUsageFlags = UMatUsageFlagsValue<0>|UMatUsageFlagsValue<1>|UMatUsageFlagsValue<2>|UMatUsageFlagsValue<4>|UMatUsageFlagsValue<2147483647>;

export interface UndistortTypesValue<T extends number> {
  value: T;
}
export type UndistortTypes = UndistortTypesValue<0>|UndistortTypesValue<1>;

export interface VariableTypeValue<T extends number> {
  value: T;
}
export type VariableType = VariableTypeValue<0>|VariableTypeValue<1>|VariableTypeValue<2>;

export interface WarpPolarModeValue<T extends number> {
  value: T;
}
export type WarpPolarMode = WarpPolarModeValue<0>|WarpPolarModeValue<256>;

export interface _InputArray_KindFlagValue<T extends number> {
  value: T;
}
export type _InputArray_KindFlag = _InputArray_KindFlagValue<16>|_InputArray_KindFlagValue<-2147483648>|_InputArray_KindFlagValue<1073741824>|_InputArray_KindFlagValue<2031616>|_InputArray_KindFlagValue<0>|_InputArray_KindFlagValue<65536>|_InputArray_KindFlagValue<131072>|_InputArray_KindFlagValue<196608>|_InputArray_KindFlagValue<262144>|_InputArray_KindFlagValue<327680>|_InputArray_KindFlagValue<458752>|_InputArray_KindFlagValue<524288>|_InputArray_KindFlagValue<589824>|_InputArray_KindFlagValue<655360>|_InputArray_KindFlagValue<720896>|_InputArray_KindFlagValue<786432>|_InputArray_KindFlagValue<851968>|_InputArray_KindFlagValue<983040>|_InputArray_KindFlagValue<1048576>|_InputArray_KindFlagValue<1114112>;

export interface _OutputArray_DepthMaskValue<T extends number> {
  value: T;
}
export type _OutputArray_DepthMask = _OutputArray_DepthMaskValue<1>|_OutputArray_DepthMaskValue<2>|_OutputArray_DepthMaskValue<4>|_OutputArray_DepthMaskValue<8>|_OutputArray_DepthMaskValue<16>|_OutputArray_DepthMaskValue<32>|_OutputArray_DepthMaskValue<64>|_OutputArray_DepthMaskValue<128>|_OutputArray_DepthMaskValue<256>|_OutputArray_DepthMaskValue<512>|_OutputArray_DepthMaskValue<1024>|_OutputArray_DepthMaskValue<2048>|_OutputArray_DepthMaskValue<4096>|_OutputArray_DepthMaskValue<32767>|_OutputArray_DepthMaskValue<32765>|_OutputArray_DepthMaskValue<32767>|_OutputArray_DepthMaskValue<96>;

export type Exception = {
  code: Error_Code,
  msg: EmbindString
};

export interface Error_CodeValue<T extends number> {
  value: T;
}
export type Error_Code = Error_CodeValue<0>|Error_CodeValue<-1>|Error_CodeValue<-2>|Error_CodeValue<-3>|Error_CodeValue<-4>|Error_CodeValue<-5>|Error_CodeValue<-6>|Error_CodeValue<-7>|Error_CodeValue<-8>|Error_CodeValue<-9>|Error_CodeValue<-10>|Error_CodeValue<-11>|Error_CodeValue<-12>|Error_CodeValue<-13>|Error_CodeValue<-14>|Error_CodeValue<-15>|Error_CodeValue<-16>|Error_CodeValue<-17>|Error_CodeValue<-18>|Error_CodeValue<-19>|Error_CodeValue<-20>|Error_CodeValue<-21>|Error_CodeValue<-22>|Error_CodeValue<-23>|Error_CodeValue<-24>|Error_CodeValue<-25>|Error_CodeValue<-26>|Error_CodeValue<-27>|Error_CodeValue<-28>|Error_CodeValue<-29>|Error_CodeValue<-30>|Error_CodeValue<-31>|Error_CodeValue<-201>|Error_CodeValue<-202>|Error_CodeValue<-203>|Error_CodeValue<-204>|Error_CodeValue<-205>|Error_CodeValue<-206>|Error_CodeValue<-207>|Error_CodeValue<-208>|Error_CodeValue<-209>|Error_CodeValue<-210>|Error_CodeValue<-211>|Error_CodeValue<-212>|Error_CodeValue<-213>|Error_CodeValue<-214>|Error_CodeValue<-215>|Error_CodeValue<-216>|Error_CodeValue<-217>|Error_CodeValue<-218>|Error_CodeValue<-219>|Error_CodeValue<-220>|Error_CodeValue<-221>|Error_CodeValue<-222>|Error_CodeValue<-223>;

export interface aruco_CornerRefineMethodValue<T extends number> {
  value: T;
}
export type aruco_CornerRefineMethod = aruco_CornerRefineMethodValue<0>|aruco_CornerRefineMethodValue<1>|aruco_CornerRefineMethodValue<2>|aruco_CornerRefineMethodValue<3>;

export interface aruco_PredefinedDictionaryTypeValue<T extends number> {
  value: T;
}
export type aruco_PredefinedDictionaryType = aruco_PredefinedDictionaryTypeValue<0>|aruco_PredefinedDictionaryTypeValue<1>|aruco_PredefinedDictionaryTypeValue<2>|aruco_PredefinedDictionaryTypeValue<3>|aruco_PredefinedDictionaryTypeValue<4>|aruco_PredefinedDictionaryTypeValue<5>|aruco_PredefinedDictionaryTypeValue<6>|aruco_PredefinedDictionaryTypeValue<7>|aruco_PredefinedDictionaryTypeValue<8>|aruco_PredefinedDictionaryTypeValue<9>|aruco_PredefinedDictionaryTypeValue<10>|aruco_PredefinedDictionaryTypeValue<11>|aruco_PredefinedDictionaryTypeValue<12>|aruco_PredefinedDictionaryTypeValue<13>|aruco_PredefinedDictionaryTypeValue<14>|aruco_PredefinedDictionaryTypeValue<15>|aruco_PredefinedDictionaryTypeValue<16>|aruco_PredefinedDictionaryTypeValue<17>|aruco_PredefinedDictionaryTypeValue<18>|aruco_PredefinedDictionaryTypeValue<19>|aruco_PredefinedDictionaryTypeValue<20>|aruco_PredefinedDictionaryTypeValue<21>;

export interface ccm_CcmTypeValue<T extends number> {
  value: T;
}
export type ccm_CcmType = ccm_CcmTypeValue<0>|ccm_CcmTypeValue<1>;

export interface ccm_ColorCheckerTypeValue<T extends number> {
  value: T;
}
export type ccm_ColorCheckerType = ccm_ColorCheckerTypeValue<0>|ccm_ColorCheckerTypeValue<1>|ccm_ColorCheckerTypeValue<2>;

export interface ccm_ColorSpaceValue<T extends number> {
  value: T;
}
export type ccm_ColorSpace = ccm_ColorSpaceValue<0>|ccm_ColorSpaceValue<1>|ccm_ColorSpaceValue<2>|ccm_ColorSpaceValue<3>|ccm_ColorSpaceValue<4>|ccm_ColorSpaceValue<5>|ccm_ColorSpaceValue<6>|ccm_ColorSpaceValue<7>|ccm_ColorSpaceValue<8>|ccm_ColorSpaceValue<9>|ccm_ColorSpaceValue<10>|ccm_ColorSpaceValue<11>|ccm_ColorSpaceValue<12>|ccm_ColorSpaceValue<13>|ccm_ColorSpaceValue<14>|ccm_ColorSpaceValue<15>|ccm_ColorSpaceValue<16>|ccm_ColorSpaceValue<17>|ccm_ColorSpaceValue<18>|ccm_ColorSpaceValue<19>|ccm_ColorSpaceValue<20>|ccm_ColorSpaceValue<21>|ccm_ColorSpaceValue<22>|ccm_ColorSpaceValue<23>|ccm_ColorSpaceValue<24>|ccm_ColorSpaceValue<25>|ccm_ColorSpaceValue<26>|ccm_ColorSpaceValue<27>|ccm_ColorSpaceValue<28>|ccm_ColorSpaceValue<29>|ccm_ColorSpaceValue<30>|ccm_ColorSpaceValue<31>|ccm_ColorSpaceValue<32>|ccm_ColorSpaceValue<33>|ccm_ColorSpaceValue<34>|ccm_ColorSpaceValue<35>|ccm_ColorSpaceValue<36>|ccm_ColorSpaceValue<37>|ccm_ColorSpaceValue<38>|ccm_ColorSpaceValue<39>;

export interface ccm_DistanceTypeValue<T extends number> {
  value: T;
}
export type ccm_DistanceType = ccm_DistanceTypeValue<0>|ccm_DistanceTypeValue<1>|ccm_DistanceTypeValue<2>|ccm_DistanceTypeValue<3>|ccm_DistanceTypeValue<4>|ccm_DistanceTypeValue<5>|ccm_DistanceTypeValue<6>|ccm_DistanceTypeValue<7>;

export interface ccm_InitialMethodTypeValue<T extends number> {
  value: T;
}
export type ccm_InitialMethodType = ccm_InitialMethodTypeValue<0>|ccm_InitialMethodTypeValue<1>;

export interface ccm_LinearizationTypeValue<T extends number> {
  value: T;
}
export type ccm_LinearizationType = ccm_LinearizationTypeValue<0>|ccm_LinearizationTypeValue<1>|ccm_LinearizationTypeValue<2>|ccm_LinearizationTypeValue<3>|ccm_LinearizationTypeValue<4>|ccm_LinearizationTypeValue<5>;

export interface detail_TestOpValue<T extends number> {
  value: T;
}
export type detail_TestOp = detail_TestOpValue<0>|detail_TestOpValue<1>|detail_TestOpValue<2>|detail_TestOpValue<3>|detail_TestOpValue<4>|detail_TestOpValue<5>|detail_TestOpValue<6>;

export interface detail_TrackerSamplerCSC_MODEValue<T extends number> {
  value: T;
}
export type detail_TrackerSamplerCSC_MODE = detail_TrackerSamplerCSC_MODEValue<1>|detail_TrackerSamplerCSC_MODEValue<2>|detail_TrackerSamplerCSC_MODEValue<3>|detail_TrackerSamplerCSC_MODEValue<4>|detail_TrackerSamplerCSC_MODEValue<5>;

export interface dnn_ActivationTypeValue<T extends number> {
  value: T;
}
export type dnn_ActivationType = dnn_ActivationTypeValue<0>|dnn_ActivationTypeValue<1>|dnn_ActivationTypeValue<2>|dnn_ActivationTypeValue<3>|dnn_ActivationTypeValue<4>|dnn_ActivationTypeValue<5>|dnn_ActivationTypeValue<6>|dnn_ActivationTypeValue<7>|dnn_ActivationTypeValue<8>|dnn_ActivationTypeValue<9>|dnn_ActivationTypeValue<10>|dnn_ActivationTypeValue<11>|dnn_ActivationTypeValue<12>|dnn_ActivationTypeValue<13>|dnn_ActivationTypeValue<14>|dnn_ActivationTypeValue<15>|dnn_ActivationTypeValue<16>|dnn_ActivationTypeValue<17>|dnn_ActivationTypeValue<18>|dnn_ActivationTypeValue<19>|dnn_ActivationTypeValue<20>|dnn_ActivationTypeValue<21>|dnn_ActivationTypeValue<22>|dnn_ActivationTypeValue<23>|dnn_ActivationTypeValue<24>;

export interface dnn_ArgKindValue<T extends number> {
  value: T;
}
export type dnn_ArgKind = dnn_ArgKindValue<0>|dnn_ArgKindValue<1>|dnn_ArgKindValue<2>|dnn_ArgKindValue<3>|dnn_ArgKindValue<4>|dnn_ArgKindValue<5>;

export interface dnn_AutoPaddingValue<T extends number> {
  value: T;
}
export type dnn_AutoPadding = dnn_AutoPaddingValue<0>|dnn_AutoPaddingValue<1>|dnn_AutoPaddingValue<2>|dnn_AutoPaddingValue<3>;

export interface dnn_BackendValue<T extends number> {
  value: T;
}
export type dnn_Backend = dnn_BackendValue<0>|dnn_BackendValue<2>|dnn_BackendValue<3>|dnn_BackendValue<4>|dnn_BackendValue<5>|dnn_BackendValue<6>|dnn_BackendValue<7>|dnn_BackendValue<8>;

export interface dnn_EngineTypeValue<T extends number> {
  value: T;
}
export type dnn_EngineType = dnn_EngineTypeValue<0>|dnn_EngineTypeValue<1>|dnn_EngineTypeValue<2>;

export interface dnn_ImagePaddingModeValue<T extends number> {
  value: T;
}
export type dnn_ImagePaddingMode = dnn_ImagePaddingModeValue<0>|dnn_ImagePaddingModeValue<1>|dnn_ImagePaddingModeValue<2>;

export interface dnn_LossReductionValue<T extends number> {
  value: T;
}
export type dnn_LossReduction = dnn_LossReductionValue<0>|dnn_LossReductionValue<1>|dnn_LossReductionValue<2>;

export interface dnn_ModelFormatValue<T extends number> {
  value: T;
}
export type dnn_ModelFormat = dnn_ModelFormatValue<0>|dnn_ModelFormatValue<1>|dnn_ModelFormatValue<2>;

export interface dnn_NaryEltwiseLayer_OPERATIONValue<T extends number> {
  value: T;
}
export type dnn_NaryEltwiseLayer_OPERATION = dnn_NaryEltwiseLayer_OPERATIONValue<0>|dnn_NaryEltwiseLayer_OPERATIONValue<1>|dnn_NaryEltwiseLayer_OPERATIONValue<2>|dnn_NaryEltwiseLayer_OPERATIONValue<3>|dnn_NaryEltwiseLayer_OPERATIONValue<4>|dnn_NaryEltwiseLayer_OPERATIONValue<5>|dnn_NaryEltwiseLayer_OPERATIONValue<6>|dnn_NaryEltwiseLayer_OPERATIONValue<7>|dnn_NaryEltwiseLayer_OPERATIONValue<8>|dnn_NaryEltwiseLayer_OPERATIONValue<9>|dnn_NaryEltwiseLayer_OPERATIONValue<10>|dnn_NaryEltwiseLayer_OPERATIONValue<11>|dnn_NaryEltwiseLayer_OPERATIONValue<12>|dnn_NaryEltwiseLayer_OPERATIONValue<13>|dnn_NaryEltwiseLayer_OPERATIONValue<14>|dnn_NaryEltwiseLayer_OPERATIONValue<15>|dnn_NaryEltwiseLayer_OPERATIONValue<16>|dnn_NaryEltwiseLayer_OPERATIONValue<17>|dnn_NaryEltwiseLayer_OPERATIONValue<18>|dnn_NaryEltwiseLayer_OPERATIONValue<19>|dnn_NaryEltwiseLayer_OPERATIONValue<20>|dnn_NaryEltwiseLayer_OPERATIONValue<21>|dnn_NaryEltwiseLayer_OPERATIONValue<22>|dnn_NaryEltwiseLayer_OPERATIONValue<23>|dnn_NaryEltwiseLayer_OPERATIONValue<24>|dnn_NaryEltwiseLayer_OPERATIONValue<25>;

export interface dnn_ProfilingModeValue<T extends number> {
  value: T;
}
export type dnn_ProfilingMode = dnn_ProfilingModeValue<0>|dnn_ProfilingModeValue<1>|dnn_ProfilingModeValue<2>;

export interface dnn_Reduce2Layer_ReduceTypeValue<T extends number> {
  value: T;
}
export type dnn_Reduce2Layer_ReduceType = dnn_Reduce2Layer_ReduceTypeValue<0>|dnn_Reduce2Layer_ReduceTypeValue<1>|dnn_Reduce2Layer_ReduceTypeValue<2>|dnn_Reduce2Layer_ReduceTypeValue<3>|dnn_Reduce2Layer_ReduceTypeValue<4>|dnn_Reduce2Layer_ReduceTypeValue<5>|dnn_Reduce2Layer_ReduceTypeValue<6>|dnn_Reduce2Layer_ReduceTypeValue<7>|dnn_Reduce2Layer_ReduceTypeValue<8>|dnn_Reduce2Layer_ReduceTypeValue<9>;

export interface dnn_SoftNMSMethodValue<T extends number> {
  value: T;
}
export type dnn_SoftNMSMethod = dnn_SoftNMSMethodValue<1>|dnn_SoftNMSMethodValue<2>;

export interface dnn_TargetValue<T extends number> {
  value: T;
}
export type dnn_Target = dnn_TargetValue<0>|dnn_TargetValue<1>|dnn_TargetValue<2>|dnn_TargetValue<3>|dnn_TargetValue<4>|dnn_TargetValue<5>|dnn_TargetValue<6>|dnn_TargetValue<7>|dnn_TargetValue<8>|dnn_TargetValue<9>|dnn_TargetValue<10>;

export interface dnn_TracingModeValue<T extends number> {
  value: T;
}
export type dnn_TracingMode = dnn_TracingModeValue<0>|dnn_TracingModeValue<1>|dnn_TracingModeValue<2>;

export interface mcc_ColorChartValue<T extends number> {
  value: T;
}
export type mcc_ColorChart = mcc_ColorChartValue<0>|mcc_ColorChartValue<1>|mcc_ColorChartValue<2>;

export interface utils_logging_LogLevelValue<T extends number> {
  value: T;
}
export type utils_logging_LogLevel = utils_logging_LogLevelValue<0>|utils_logging_LogLevelValue<1>|utils_logging_LogLevelValue<2>|utils_logging_LogLevelValue<3>|utils_logging_LogLevelValue<4>|utils_logging_LogLevelValue<5>|utils_logging_LogLevelValue<6>|utils_logging_LogLevelValue<2147483647>;

interface EmbindModule {
  IntVector: {
    new(): IntVector;
  };
  CharVector: {
    new(): CharVector;
  };
  FloatVector: {
    new(): FloatVector;
  };
  DoubleVector: {
    new(): DoubleVector;
  };
  StringVector: {
    new(): StringVector;
  };
  PointVector: {
    new(): PointVector;
  };
  Point2fVector: {
    new(): Point2fVector;
  };
  Point3fVector: {
    new(): Point3fVector;
  };
  MatVector: {
    new(): MatVector;
  };
  RectVector: {
    new(): RectVector;
  };
  KeyPointVector: {
    new(): KeyPointVector;
  };
  DMatchVector: {
    new(): DMatchVector;
  };
  CharVectorVector: {
    new(): CharVectorVector;
  };
  DMatchVectorVector: {
    new(): DMatchVectorVector;
  };
  KeyPointVectorVector: {
    new(): KeyPointVectorVector;
  };
  PointVectorVector: {
    new(): PointVectorVector;
  };
  Mat: {
    new(): Mat;
    new(_0: Mat): Mat;
    new(_0: number, _1: number, _2: number): Mat;
    new(_0: number, _1: number, _2: number, _3: bigint, _4: bigint): Mat;
    new(_0: Size, _1: number): Mat;
    new(_0: number, _1: number, _2: number, _3: Scalar): Mat;
    eye(_0: number, _1: number, _2: number): Mat;
    ones(_0: number, _1: number, _2: number): Mat;
    zeros(_0: number, _1: number, _2: number): Mat;
    eye(_0: Size, _1: number): Mat;
    ones(_0: Size, _1: number): Mat;
    zeros(_0: Size, _1: number): Mat;
  };
  boxPoints(_0: RotatedRect): any;
  rotatedRectPoints(_0: RotatedRect): any;
  rotatedRectBoundingRect(_0: RotatedRect): Rect;
  rotatedRectBoundingRect2f(_0: RotatedRect): Rect2f;
  minMaxLoc(_0: Mat, _1: Mat): MinMaxLoc;
  minMaxLoc(_0: Mat): MinMaxLoc;
  CV_MAT_DEPTH(_0: number): number;
  getBuildInformation(): string;
  minEnclosingCircle(_0: Mat): Circle;
  floodFill(_0: Mat, _1: Mat, _2: Point, _3: Scalar, _4: any, _5: Scalar, _6: Scalar, _7: number): number;
  floodFill(_0: Mat, _1: Mat, _2: Point, _3: Scalar, _4: any, _5: Scalar, _6: Scalar): number;
  floodFill(_0: Mat, _1: Mat, _2: Point, _3: Scalar, _4: any, _5: Scalar): number;
  floodFill(_0: Mat, _1: Mat, _2: Point, _3: Scalar, _4: any): number;
  floodFill(_0: Mat, _1: Mat, _2: Point, _3: Scalar): number;
  morphologyDefaultBorderValue(): Scalar;
  CamShift(_0: Mat, _1: Rect, _2: TermCriteria): any;
  meanShift(_0: Mat, _1: Rect, _2: TermCriteria): any;
  Tracker: {};
  CV_8UC1: number;
  CV_8UC2: number;
  CV_8UC3: number;
  CV_8UC4: number;
  CV_8SC1: number;
  CV_8SC2: number;
  CV_8SC3: number;
  CV_8SC4: number;
  CV_16UC1: number;
  CV_16UC2: number;
  CV_16UC3: number;
  CV_16UC4: number;
  CV_16SC1: number;
  CV_16SC2: number;
  CV_16SC3: number;
  CV_16SC4: number;
  CV_32SC1: number;
  CV_32SC2: number;
  CV_32SC3: number;
  CV_32SC4: number;
  CV_32FC1: number;
  CV_32FC2: number;
  CV_32FC3: number;
  CV_32FC4: number;
  CV_64FC1: number;
  CV_64FC2: number;
  CV_64FC3: number;
  CV_64FC4: number;
  CV_8U: number;
  CV_8S: number;
  CV_16U: number;
  CV_16S: number;
  CV_32S: number;
  CV_32F: number;
  CV_64F: number;
  INT_MIN: number;
  INT_MAX: number;
  Canny(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: boolean): void;
  Canny(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  Canny(_0: Mat, _1: Mat, _2: number, _3: number): void;
  Canny1(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number, _5: boolean): void;
  Canny1(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): void;
  GaussianBlur(_0: Mat, _1: Mat, _2: Size, _3: number, _4: number, _5: number): void;
  GaussianBlur(_0: Mat, _1: Mat, _2: Size, _3: number, _4: number): void;
  GaussianBlur(_0: Mat, _1: Mat, _2: Size, _3: number): void;
  HoughCircles(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number): void;
  HoughCircles(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): void;
  HoughCircles(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  HoughCircles(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  HoughCircles(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  HoughLines(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: boolean): void;
  HoughLines(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number): void;
  HoughLines(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): void;
  HoughLines(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  HoughLines(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  HoughLines(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  HoughLinesP(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  HoughLinesP(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  HoughLinesP(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  HuMoments(_0: Moments, _1: Mat): void;
  LUT(_0: Mat, _1: Mat, _2: Mat): void;
  Laplacian(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  Laplacian(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  Laplacian(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  Laplacian(_0: Mat, _1: Mat, _2: number, _3: number): void;
  Laplacian(_0: Mat, _1: Mat, _2: number): void;
  Rodrigues(_0: Mat, _1: Mat, _2: Mat): void;
  Rodrigues(_0: Mat, _1: Mat): void;
  Scharr(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): void;
  Scharr(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  Scharr(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  Scharr(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  Sobel(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number): void;
  Sobel(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): void;
  Sobel(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  Sobel(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  Sobel(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  absdiff(_0: Mat, _1: Mat, _2: Mat): void;
  adaptiveThreshold(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  add(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number): void;
  add(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  add(_0: Mat, _1: Mat, _2: Mat): void;
  addWeighted(_0: Mat, _1: number, _2: Mat, _3: number, _4: number, _5: Mat, _6: number): void;
  addWeighted(_0: Mat, _1: number, _2: Mat, _3: number, _4: number, _5: Mat): void;
  applyColorMap(_0: Mat, _1: Mat, _2: number): void;
  applyColorMap1(_0: Mat, _1: Mat, _2: Mat): void;
  approxPolyDP(_0: Mat, _1: Mat, _2: number, _3: boolean): void;
  approxPolyN(_0: Mat, _1: Mat, _2: number, _3: number, _4: boolean): void;
  approxPolyN(_0: Mat, _1: Mat, _2: number, _3: number): void;
  approxPolyN(_0: Mat, _1: Mat, _2: number): void;
  arcLength(_0: Mat, _1: boolean): number;
  arrowedLine(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number, _5: number, _6: number, _7: number): void;
  arrowedLine(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number, _5: number, _6: number): void;
  arrowedLine(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number, _5: number): void;
  arrowedLine(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number): void;
  arrowedLine(_0: Mat, _1: Point, _2: Point, _3: Scalar): void;
  bilateralFilter(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  bilateralFilter(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  bitwise_and(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  bitwise_and(_0: Mat, _1: Mat, _2: Mat): void;
  bitwise_not(_0: Mat, _1: Mat, _2: Mat): void;
  bitwise_not(_0: Mat, _1: Mat): void;
  bitwise_or(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  bitwise_or(_0: Mat, _1: Mat, _2: Mat): void;
  bitwise_xor(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  bitwise_xor(_0: Mat, _1: Mat, _2: Mat): void;
  blendLinear(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat): void;
  blur(_0: Mat, _1: Mat, _2: Size, _3: Point, _4: number): void;
  blur(_0: Mat, _1: Mat, _2: Size, _3: Point): void;
  blur(_0: Mat, _1: Mat, _2: Size): void;
  boundingRect(_0: Mat): Rect;
  boxFilter(_0: Mat, _1: Mat, _2: number, _3: Size, _4: Point, _5: boolean, _6: number): void;
  boxFilter(_0: Mat, _1: Mat, _2: number, _3: Size, _4: Point, _5: boolean): void;
  boxFilter(_0: Mat, _1: Mat, _2: number, _3: Size, _4: Point): void;
  boxFilter(_0: Mat, _1: Mat, _2: number, _3: Size): void;
  calcBackProject(_0: MatVector, _1: any, _2: Mat, _3: Mat, _4: any, _5: number): void;
  calcHist(_0: MatVector, _1: any, _2: Mat, _3: Mat, _4: any, _5: any, _6: boolean): void;
  calcHist(_0: MatVector, _1: any, _2: Mat, _3: Mat, _4: any, _5: any): void;
  calcOpticalFlowFarneback(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number): void;
  calcOpticalFlowPyrLK(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Size, _7: number, _8: TermCriteria, _9: number, _10: number): void;
  calcOpticalFlowPyrLK(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Size, _7: number, _8: TermCriteria, _9: number): void;
  calcOpticalFlowPyrLK(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Size, _7: number, _8: TermCriteria): void;
  calcOpticalFlowPyrLK(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Size, _7: number): void;
  calcOpticalFlowPyrLK(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Size): void;
  calcOpticalFlowPyrLK(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat): void;
  calibrateCameraExtended(_0: MatVector, _1: MatVector, _2: Size, _3: Mat, _4: Mat, _5: MatVector, _6: MatVector, _7: Mat, _8: Mat, _9: Mat, _10: number, _11: TermCriteria): number;
  calibrateCameraExtended(_0: MatVector, _1: MatVector, _2: Size, _3: Mat, _4: Mat, _5: MatVector, _6: MatVector, _7: Mat, _8: Mat, _9: Mat, _10: number): number;
  calibrateCameraExtended(_0: MatVector, _1: MatVector, _2: Size, _3: Mat, _4: Mat, _5: MatVector, _6: MatVector, _7: Mat, _8: Mat, _9: Mat): number;
  cartToPolar(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: boolean): void;
  cartToPolar(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  circle(_0: Mat, _1: Point, _2: number, _3: Scalar, _4: number, _5: number, _6: number): void;
  circle(_0: Mat, _1: Point, _2: number, _3: Scalar, _4: number, _5: number): void;
  circle(_0: Mat, _1: Point, _2: number, _3: Scalar, _4: number): void;
  circle(_0: Mat, _1: Point, _2: number, _3: Scalar): void;
  clipLine(_0: Rect, _1: Point, _2: Point): boolean;
  compare(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  compareHist(_0: Mat, _1: Mat, _2: number): number;
  connectedComponents(_0: Mat, _1: Mat, _2: number, _3: number): number;
  connectedComponents(_0: Mat, _1: Mat, _2: number): number;
  connectedComponents(_0: Mat, _1: Mat): number;
  connectedComponentsWithStats(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number, _5: number): number;
  connectedComponentsWithStats(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number): number;
  connectedComponentsWithStats(_0: Mat, _1: Mat, _2: Mat, _3: Mat): number;
  contourArea(_0: Mat, _1: boolean): number;
  contourArea(_0: Mat): number;
  convertMaps(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number, _5: boolean): void;
  convertMaps(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number): void;
  convertScaleAbs(_0: Mat, _1: Mat, _2: number, _3: number): void;
  convertScaleAbs(_0: Mat, _1: Mat, _2: number): void;
  convertScaleAbs(_0: Mat, _1: Mat): void;
  convexHull(_0: Mat, _1: Mat, _2: boolean, _3: boolean): void;
  convexHull(_0: Mat, _1: Mat, _2: boolean): void;
  convexHull(_0: Mat, _1: Mat): void;
  convexityDefects(_0: Mat, _1: Mat, _2: Mat): void;
  copyMakeBorder(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number, _7: Scalar): void;
  copyMakeBorder(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  cornerHarris(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  cornerHarris(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  cornerMinEigenVal(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  cornerMinEigenVal(_0: Mat, _1: Mat, _2: number, _3: number): void;
  cornerMinEigenVal(_0: Mat, _1: Mat, _2: number): void;
  countNonZero(_0: Mat): number;
  createHanningWindow(_0: Mat, _1: Size, _2: number): void;
  cvtColor(_0: Mat, _1: Mat, _2: number, _3: number): void;
  cvtColor(_0: Mat, _1: Mat, _2: number): void;
  demosaicing(_0: Mat, _1: Mat, _2: number, _3: number): void;
  demosaicing(_0: Mat, _1: Mat, _2: number): void;
  determinant(_0: Mat): number;
  dft(_0: Mat, _1: Mat, _2: number, _3: number): void;
  dft(_0: Mat, _1: Mat, _2: number): void;
  dft(_0: Mat, _1: Mat): void;
  dilate(_0: Mat, _1: Mat, _2: Mat, _3: Point, _4: number, _5: number, _6: Scalar): void;
  dilate(_0: Mat, _1: Mat, _2: Mat, _3: Point, _4: number, _5: number): void;
  dilate(_0: Mat, _1: Mat, _2: Mat, _3: Point, _4: number): void;
  dilate(_0: Mat, _1: Mat, _2: Mat, _3: Point): void;
  dilate(_0: Mat, _1: Mat, _2: Mat): void;
  distanceTransform(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  distanceTransform(_0: Mat, _1: Mat, _2: number, _3: number): void;
  distanceTransformWithLabels(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number, _5: number): void;
  distanceTransformWithLabels(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): void;
  divSpectrums(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: boolean): void;
  divSpectrums(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  divide(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): void;
  divide(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  divide(_0: Mat, _1: Mat, _2: Mat): void;
  divide1(_0: number, _1: Mat, _2: Mat, _3: number): void;
  divide1(_0: number, _1: Mat, _2: Mat): void;
  drawContours(_0: Mat, _1: MatVector, _2: number, _3: Scalar, _4: number, _5: number, _6: Mat, _7: number, _8: Point): void;
  drawContours(_0: Mat, _1: MatVector, _2: number, _3: Scalar, _4: number, _5: number, _6: Mat, _7: number): void;
  drawContours(_0: Mat, _1: MatVector, _2: number, _3: Scalar, _4: number, _5: number, _6: Mat): void;
  drawContours(_0: Mat, _1: MatVector, _2: number, _3: Scalar, _4: number, _5: number): void;
  drawContours(_0: Mat, _1: MatVector, _2: number, _3: Scalar, _4: number): void;
  drawContours(_0: Mat, _1: MatVector, _2: number, _3: Scalar): void;
  drawFrameAxes(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: number, _6: number): void;
  drawFrameAxes(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: number): void;
  drawKeypoints(_0: Mat, _1: KeyPointVector, _2: Mat, _3: Scalar): void;
  drawKeypoints(_0: Mat, _1: KeyPointVector, _2: Mat): void;
  drawMarker(_0: Mat, _1: Point, _2: Scalar, _3: number, _4: number, _5: number, _6: number): void;
  drawMarker(_0: Mat, _1: Point, _2: Scalar, _3: number, _4: number, _5: number): void;
  drawMarker(_0: Mat, _1: Point, _2: Scalar, _3: number, _4: number): void;
  drawMarker(_0: Mat, _1: Point, _2: Scalar, _3: number): void;
  drawMarker(_0: Mat, _1: Point, _2: Scalar): void;
  drawMatches(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: Scalar, _7: Scalar, _8: any): void;
  drawMatches(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: Scalar, _7: Scalar): void;
  drawMatches(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: Scalar): void;
  drawMatches(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat): void;
  drawMatches1(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: number, _7: Scalar, _8: Scalar, _9: any): void;
  drawMatches1(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: number, _7: Scalar, _8: Scalar): void;
  drawMatches1(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: number, _7: Scalar): void;
  drawMatches1(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: number): void;
  drawMatchesKnn(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVectorVector, _5: Mat, _6: Scalar, _7: Scalar, _8: CharVectorVector): void;
  drawMatchesKnn(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVectorVector, _5: Mat, _6: Scalar, _7: Scalar): void;
  drawMatchesKnn(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVectorVector, _5: Mat, _6: Scalar): void;
  drawMatchesKnn(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVectorVector, _5: Mat): void;
  eigen(_0: Mat, _1: Mat, _2: Mat): boolean;
  eigen(_0: Mat, _1: Mat): boolean;
  ellipse(_0: Mat, _1: Point, _2: Size, _3: number, _4: number, _5: number, _6: Scalar, _7: number, _8: number, _9: number): void;
  ellipse(_0: Mat, _1: Point, _2: Size, _3: number, _4: number, _5: number, _6: Scalar, _7: number, _8: number): void;
  ellipse(_0: Mat, _1: Point, _2: Size, _3: number, _4: number, _5: number, _6: Scalar, _7: number): void;
  ellipse(_0: Mat, _1: Point, _2: Size, _3: number, _4: number, _5: number, _6: Scalar): void;
  ellipse1(_0: Mat, _1: RotatedRect, _2: Scalar, _3: number, _4: number): void;
  ellipse1(_0: Mat, _1: RotatedRect, _2: Scalar, _3: number): void;
  ellipse1(_0: Mat, _1: RotatedRect, _2: Scalar): void;
  ellipse2Poly(_0: Point, _1: Size, _2: number, _3: number, _4: number, _5: number, _6: PointVector): void;
  equalizeHist(_0: Mat, _1: Mat): void;
  erode(_0: Mat, _1: Mat, _2: Mat, _3: Point, _4: number, _5: number, _6: Scalar): void;
  erode(_0: Mat, _1: Mat, _2: Mat, _3: Point, _4: number, _5: number): void;
  erode(_0: Mat, _1: Mat, _2: Mat, _3: Point, _4: number): void;
  erode(_0: Mat, _1: Mat, _2: Mat, _3: Point): void;
  erode(_0: Mat, _1: Mat, _2: Mat): void;
  estimateAffine2D(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number, _5: bigint, _6: number, _7: bigint): Mat;
  estimateAffine2D(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number, _5: bigint, _6: number): Mat;
  estimateAffine2D(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number, _5: bigint): Mat;
  estimateAffine2D(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): Mat;
  estimateAffine2D(_0: Mat, _1: Mat, _2: Mat, _3: number): Mat;
  estimateAffine2D(_0: Mat, _1: Mat, _2: Mat): Mat;
  estimateAffine2D(_0: Mat, _1: Mat): Mat;
  exp(_0: Mat, _1: Mat): void;
  fillConvexPoly(_0: Mat, _1: Mat, _2: Scalar, _3: number, _4: number): void;
  fillConvexPoly(_0: Mat, _1: Mat, _2: Scalar, _3: number): void;
  fillConvexPoly(_0: Mat, _1: Mat, _2: Scalar): void;
  fillPoly(_0: Mat, _1: MatVector, _2: Scalar, _3: number, _4: number, _5: Point): void;
  fillPoly(_0: Mat, _1: MatVector, _2: Scalar, _3: number, _4: number): void;
  fillPoly(_0: Mat, _1: MatVector, _2: Scalar, _3: number): void;
  fillPoly(_0: Mat, _1: MatVector, _2: Scalar): void;
  filter2D(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Point, _5: number, _6: number): void;
  filter2D(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Point, _5: number): void;
  filter2D(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Point): void;
  filter2D(_0: Mat, _1: Mat, _2: number, _3: Mat): void;
  findContours(_0: Mat, _1: MatVector, _2: Mat, _3: number, _4: number, _5: Point): void;
  findContours(_0: Mat, _1: MatVector, _2: Mat, _3: number, _4: number): void;
  findContoursLinkRuns(_0: Mat, _1: MatVector, _2: Mat): void;
  findContoursLinkRuns1(_0: Mat, _1: MatVector): void;
  findHomography(_0: Mat, _1: Mat, _2: number, _3: number, _4: Mat, _5: number, _6: number): Mat;
  findHomography(_0: Mat, _1: Mat, _2: number, _3: number, _4: Mat, _5: number): Mat;
  findHomography(_0: Mat, _1: Mat, _2: number, _3: number, _4: Mat): Mat;
  findHomography(_0: Mat, _1: Mat, _2: number, _3: number): Mat;
  findHomography(_0: Mat, _1: Mat, _2: number): Mat;
  findHomography(_0: Mat, _1: Mat): Mat;
  findTransformECC(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: TermCriteria, _5: Mat, _6: number): number;
  findTransformECC1(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: TermCriteria, _5: Mat): number;
  findTransformECC1(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: TermCriteria): number;
  findTransformECC1(_0: Mat, _1: Mat, _2: Mat, _3: number): number;
  findTransformECC1(_0: Mat, _1: Mat, _2: Mat): number;
  fitEllipse(_0: Mat): RotatedRect;
  fitEllipseAMS(_0: Mat): RotatedRect;
  fitEllipseDirect(_0: Mat): RotatedRect;
  fitLine(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  flip(_0: Mat, _1: Mat, _2: number): void;
  gemm(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: number, _5: Mat, _6: number): void;
  gemm(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: number, _5: Mat): void;
  getAffineTransform(_0: Mat, _1: Mat): Mat;
  getDefaultNewCameraMatrix(_0: Mat, _1: Size, _2: boolean): Mat;
  getDefaultNewCameraMatrix(_0: Mat, _1: Size): Mat;
  getDefaultNewCameraMatrix(_0: Mat): Mat;
  getFontScaleFromHeight(_0: number, _1: number, _2: number): number;
  getFontScaleFromHeight(_0: number, _1: number): number;
  getOptimalDFTSize(_0: number): number;
  getPerspectiveTransform(_0: Mat, _1: Mat, _2: number): Mat;
  getPerspectiveTransform(_0: Mat, _1: Mat): Mat;
  getRectSubPix(_0: Mat, _1: Size, _2: Point2f, _3: Mat, _4: number): void;
  getRectSubPix(_0: Mat, _1: Size, _2: Point2f, _3: Mat): void;
  getRotationMatrix2D(_0: Point2f, _1: number, _2: number): Mat;
  getStructuringElement(_0: number, _1: Size, _2: Point): Mat;
  getStructuringElement(_0: number, _1: Size): Mat;
  grabCut(_0: Mat, _1: Mat, _2: Rect, _3: Mat, _4: Mat, _5: number, _6: number): void;
  grabCut(_0: Mat, _1: Mat, _2: Rect, _3: Mat, _4: Mat, _5: number): void;
  hconcat(_0: MatVector, _1: Mat): void;
  inRange(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  initUndistortRectifyMap(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Size, _5: number, _6: Mat, _7: Mat): void;
  inpaint(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): void;
  integral(_0: Mat, _1: Mat, _2: number): void;
  integral(_0: Mat, _1: Mat): void;
  integral2(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): void;
  integral2(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  integral2(_0: Mat, _1: Mat, _2: Mat): void;
  intersectConvexConvex(_0: Mat, _1: Mat, _2: Mat, _3: boolean): number;
  intersectConvexConvex(_0: Mat, _1: Mat, _2: Mat): number;
  invert(_0: Mat, _1: Mat, _2: number): number;
  invert(_0: Mat, _1: Mat): number;
  invertAffineTransform(_0: Mat, _1: Mat): void;
  isContourConvex(_0: Mat): boolean;
  kmeans(_0: Mat, _1: number, _2: Mat, _3: TermCriteria, _4: number, _5: number, _6: Mat): number;
  kmeans(_0: Mat, _1: number, _2: Mat, _3: TermCriteria, _4: number, _5: number): number;
  line(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number, _5: number, _6: number): void;
  line(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number, _5: number): void;
  line(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number): void;
  line(_0: Mat, _1: Point, _2: Point, _3: Scalar): void;
  log(_0: Mat, _1: Mat): void;
  magnitude(_0: Mat, _1: Mat, _2: Mat): void;
  matchShapes(_0: Mat, _1: Mat, _2: number, _3: number): number;
  matchTemplate(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: Mat): void;
  matchTemplate(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  max(_0: Mat, _1: Mat, _2: Mat): void;
  mean(_0: Mat, _1: Mat): Scalar;
  mean(_0: Mat): Scalar;
  meanStdDev(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  meanStdDev(_0: Mat, _1: Mat, _2: Mat): void;
  medianBlur(_0: Mat, _1: Mat, _2: number): void;
  merge(_0: MatVector, _1: Mat): void;
  min(_0: Mat, _1: Mat, _2: Mat): void;
  minAreaRect(_0: Mat): RotatedRect;
  minEnclosingTriangle(_0: Mat, _1: Mat): number;
  mixChannels(_0: MatVector, _1: MatVector, _2: any): void;
  moments(_0: Mat, _1: boolean): Moments;
  moments(_0: Mat): Moments;
  morphologyEx(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Point, _5: number, _6: number, _7: Scalar): void;
  morphologyEx(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Point, _5: number, _6: number): void;
  morphologyEx(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Point, _5: number): void;
  morphologyEx(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Point): void;
  morphologyEx(_0: Mat, _1: Mat, _2: number, _3: Mat): void;
  multiply(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): void;
  multiply(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  multiply(_0: Mat, _1: Mat, _2: Mat): void;
  norm(_0: Mat, _1: number, _2: Mat): number;
  norm(_0: Mat, _1: number): number;
  norm(_0: Mat): number;
  norm1(_0: Mat, _1: Mat, _2: number, _3: Mat): number;
  norm1(_0: Mat, _1: Mat, _2: number): number;
  norm1(_0: Mat, _1: Mat): number;
  normalize(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number, _6: Mat): void;
  normalize(_0: Mat, _1: Mat, _2: number, _3: number, _4: number, _5: number): void;
  normalize(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  normalize(_0: Mat, _1: Mat, _2: number, _3: number): void;
  normalize(_0: Mat, _1: Mat, _2: number): void;
  normalize(_0: Mat, _1: Mat): void;
  perspectiveTransform(_0: Mat, _1: Mat, _2: Mat): void;
  pointPolygonTest(_0: Mat, _1: Point2f, _2: boolean): number;
  polarToCart(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: boolean): void;
  polarToCart(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  polylines(_0: Mat, _1: MatVector, _2: boolean, _3: Scalar, _4: number, _5: number, _6: number): void;
  polylines(_0: Mat, _1: MatVector, _2: boolean, _3: Scalar, _4: number, _5: number): void;
  polylines(_0: Mat, _1: MatVector, _2: boolean, _3: Scalar, _4: number): void;
  polylines(_0: Mat, _1: MatVector, _2: boolean, _3: Scalar): void;
  pow(_0: Mat, _1: number, _2: Mat): void;
  preCornerDetect(_0: Mat, _1: Mat, _2: number, _3: number): void;
  preCornerDetect(_0: Mat, _1: Mat, _2: number): void;
  projectPoints(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Mat, _7: number): void;
  projectPoints(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Mat): void;
  projectPoints(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat): void;
  putText(_0: Mat, _1: EmbindString, _2: Point, _3: number, _4: number, _5: Scalar, _6: number, _7: number, _8: boolean): void;
  putText(_0: Mat, _1: EmbindString, _2: Point, _3: number, _4: number, _5: Scalar, _6: number, _7: number): void;
  putText(_0: Mat, _1: EmbindString, _2: Point, _3: number, _4: number, _5: Scalar, _6: number): void;
  putText(_0: Mat, _1: EmbindString, _2: Point, _3: number, _4: number, _5: Scalar): void;
  pyrDown(_0: Mat, _1: Mat, _2: Size, _3: number): void;
  pyrDown(_0: Mat, _1: Mat, _2: Size): void;
  pyrDown(_0: Mat, _1: Mat): void;
  pyrUp(_0: Mat, _1: Mat, _2: Size, _3: number): void;
  pyrUp(_0: Mat, _1: Mat, _2: Size): void;
  pyrUp(_0: Mat, _1: Mat): void;
  randn(_0: Mat, _1: Mat, _2: Mat): void;
  randu(_0: Mat, _1: Mat, _2: Mat): void;
  rectangle(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number, _5: number, _6: number): void;
  rectangle(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number, _5: number): void;
  rectangle(_0: Mat, _1: Point, _2: Point, _3: Scalar, _4: number): void;
  rectangle(_0: Mat, _1: Point, _2: Point, _3: Scalar): void;
  rectangle1(_0: Mat, _1: Rect, _2: Scalar, _3: number, _4: number, _5: number): void;
  rectangle1(_0: Mat, _1: Rect, _2: Scalar, _3: number, _4: number): void;
  rectangle1(_0: Mat, _1: Rect, _2: Scalar, _3: number): void;
  rectangle1(_0: Mat, _1: Rect, _2: Scalar): void;
  reduce(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): void;
  reduce(_0: Mat, _1: Mat, _2: number, _3: number): void;
  remap(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number, _5: number, _6: Scalar): void;
  remap(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number, _5: number): void;
  remap(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number): void;
  repeat(_0: Mat, _1: number, _2: number, _3: Mat): void;
  repeat1(_0: Mat, _1: any, _2: Mat): void;
  resize(_0: Mat, _1: Mat, _2: Size, _3: number, _4: number, _5: number): void;
  resize(_0: Mat, _1: Mat, _2: Size, _3: number, _4: number): void;
  resize(_0: Mat, _1: Mat, _2: Size, _3: number): void;
  resize(_0: Mat, _1: Mat, _2: Size): void;
  rotate(_0: Mat, _1: Mat, _2: number): void;
  rotatedRectangleIntersection(_0: RotatedRect, _1: RotatedRect, _2: Mat): number;
  sepFilter2D(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Mat, _5: Point, _6: number, _7: number): void;
  sepFilter2D(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Mat, _5: Point, _6: number): void;
  sepFilter2D(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Mat, _5: Point): void;
  sepFilter2D(_0: Mat, _1: Mat, _2: number, _3: Mat, _4: Mat): void;
  setIdentity(_0: Mat, _1: Scalar): void;
  setIdentity(_0: Mat): void;
  setRNGSeed(_0: number): void;
  solve(_0: Mat, _1: Mat, _2: Mat, _3: number): boolean;
  solve(_0: Mat, _1: Mat, _2: Mat): boolean;
  solvePnP(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean, _7: number): boolean;
  solvePnP(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean): boolean;
  solvePnP(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat): boolean;
  solvePnPRansac(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean, _7: number, _8: number, _9: number, _10: Mat, _11: number): boolean;
  solvePnPRansac(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean, _7: number, _8: number, _9: number, _10: Mat): boolean;
  solvePnPRansac(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean, _7: number, _8: number, _9: number): boolean;
  solvePnPRansac(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean, _7: number, _8: number): boolean;
  solvePnPRansac(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean, _7: number): boolean;
  solvePnPRansac(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: boolean): boolean;
  solvePnPRansac(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat): boolean;
  solvePnPRansac1(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Mat): boolean;
  solvePnPRefineLM(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: TermCriteria): void;
  solvePnPRefineLM(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat): void;
  solvePoly(_0: Mat, _1: Mat, _2: number): number;
  solvePoly(_0: Mat, _1: Mat): number;
  spatialGradient(_0: Mat, _1: Mat, _2: Mat, _3: number, _4: number): void;
  spatialGradient(_0: Mat, _1: Mat, _2: Mat, _3: number): void;
  spatialGradient(_0: Mat, _1: Mat, _2: Mat): void;
  split(_0: Mat, _1: MatVector): void;
  split1(_0: Mat, _1: number, _2: any, _3: MatVector): void;
  sqrBoxFilter(_0: Mat, _1: Mat, _2: number, _3: Size, _4: Point, _5: boolean, _6: number): void;
  sqrBoxFilter(_0: Mat, _1: Mat, _2: number, _3: Size, _4: Point, _5: boolean): void;
  sqrBoxFilter(_0: Mat, _1: Mat, _2: number, _3: Size, _4: Point): void;
  sqrBoxFilter(_0: Mat, _1: Mat, _2: number, _3: Size): void;
  sqrt(_0: Mat, _1: Mat): void;
  stackBlur(_0: Mat, _1: Mat, _2: Size): void;
  subtract(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number): void;
  subtract(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  subtract(_0: Mat, _1: Mat, _2: Mat): void;
  threshold(_0: Mat, _1: Mat, _2: number, _3: number, _4: number): number;
  trace(_0: Mat): Scalar;
  transform(_0: Mat, _1: Mat, _2: Mat): void;
  transpose(_0: Mat, _1: Mat): void;
  transpose1(_0: Mat, _1: any, _2: Mat): void;
  undistort(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat): void;
  undistort(_0: Mat, _1: Mat, _2: Mat, _3: Mat): void;
  vconcat(_0: MatVector, _1: Mat): void;
  warpAffine(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number, _5: number, _6: Scalar): void;
  warpAffine(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number, _5: number): void;
  warpAffine(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number): void;
  warpAffine(_0: Mat, _1: Mat, _2: Mat, _3: Size): void;
  warpPerspective(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number, _5: number, _6: Scalar): void;
  warpPerspective(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number, _5: number): void;
  warpPerspective(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number): void;
  warpPerspective(_0: Mat, _1: Mat, _2: Mat, _3: Size): void;
  warpPolar(_0: Mat, _1: Mat, _2: Size, _3: Point2f, _4: number, _5: number): void;
  watershed(_0: Mat, _1: Mat): void;
  drawDetectedCornersCharuco(_0: Mat, _1: Mat, _2: Mat, _3: Scalar): void;
  drawDetectedCornersCharuco(_0: Mat, _1: Mat, _2: Mat): void;
  drawDetectedCornersCharuco(_0: Mat, _1: Mat): void;
  drawDetectedDiamonds(_0: Mat, _1: MatVector, _2: Mat, _3: Scalar): void;
  drawDetectedDiamonds(_0: Mat, _1: MatVector, _2: Mat): void;
  drawDetectedDiamonds(_0: Mat, _1: MatVector): void;
  drawDetectedMarkers(_0: Mat, _1: MatVector, _2: Mat, _3: Scalar): void;
  drawDetectedMarkers(_0: Mat, _1: MatVector, _2: Mat): void;
  drawDetectedMarkers(_0: Mat, _1: MatVector): void;
  blobFromImage(_0: Mat, _1: number, _2: Size, _3: Scalar, _4: boolean, _5: boolean, _6: number, _7: number): Mat;
  blobFromImage(_0: Mat, _1: number, _2: Size, _3: Scalar, _4: boolean, _5: boolean, _6: number): Mat;
  blobFromImage(_0: Mat, _1: number, _2: Size, _3: Scalar, _4: boolean, _5: boolean): Mat;
  blobFromImage(_0: Mat, _1: number, _2: Size, _3: Scalar, _4: boolean): Mat;
  blobFromImage(_0: Mat, _1: number, _2: Size, _3: Scalar): Mat;
  blobFromImage(_0: Mat, _1: number, _2: Size): Mat;
  blobFromImage(_0: Mat, _1: number): Mat;
  blobFromImage(_0: Mat): Mat;
  fisheye_initUndistortRectifyMap(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Size, _5: number, _6: Mat, _7: Mat): void;
  fisheye_projectPoints(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: number, _7: Mat): void;
  fisheye_projectPoints(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: number): void;
  fisheye_projectPoints(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat): void;
  Algorithm: {};
  AlignExposures: {};
  AlignMTB: {
    new(_0: number, _1: number, _2: boolean): AlignMTB;
    new(_0: number, _1: number): AlignMTB;
    new(_0: number): AlignMTB;
    new(): AlignMTB;
  };
  BackgroundSubtractor: {};
  BackgroundSubtractorMOG2: {
    new(_0: number, _1: number, _2: boolean): BackgroundSubtractorMOG2;
    new(_0: number, _1: number): BackgroundSubtractorMOG2;
    new(_0: number): BackgroundSubtractorMOG2;
    new(): BackgroundSubtractorMOG2;
  };
  CLAHE: {
    new(_0: number, _1: Size): CLAHE;
    new(_0: number): CLAHE;
    new(): CLAHE;
  };
  CalibrateCRF: {};
  CalibrateDebevec: {
    new(_0: number, _1: number, _2: boolean): CalibrateDebevec;
    new(_0: number, _1: number): CalibrateDebevec;
    new(_0: number): CalibrateDebevec;
    new(): CalibrateDebevec;
  };
  CalibrateRobertson: {
    new(_0: number, _1: number): CalibrateRobertson;
    new(_0: number): CalibrateRobertson;
    new(): CalibrateRobertson;
  };
  DescriptorMatcher: {
    new(_0: EmbindString): DescriptorMatcher;
  };
  BFMatcher: {
    new(_0: number, _1: boolean): BFMatcher;
    new(_0: number): BFMatcher;
    new(): BFMatcher;
  };
  FaceDetectorYN: {
    new(_0: EmbindString, _1: EmbindString, _2: Size, _3: number, _4: number, _5: number, _6: number, _7: number): FaceDetectorYN;
    new(_0: EmbindString, _1: EmbindString, _2: Size, _3: number, _4: number, _5: number, _6: number): FaceDetectorYN;
    new(_0: EmbindString, _1: EmbindString, _2: Size, _3: number, _4: number, _5: number): FaceDetectorYN;
    new(_0: EmbindString, _1: EmbindString, _2: Size, _3: number, _4: number): FaceDetectorYN;
    new(_0: EmbindString, _1: EmbindString, _2: Size, _3: number): FaceDetectorYN;
    new(_0: EmbindString, _1: EmbindString, _2: Size): FaceDetectorYN;
    new(_0: EmbindString, _1: any, _2: any, _3: Size, _4: number, _5: number, _6: number, _7: number, _8: number): FaceDetectorYN;
  };
  Feature2D: {};
  FastFeatureDetector: {
    new(_0: number, _1: boolean): FastFeatureDetector;
    new(_0: number): FastFeatureDetector;
    new(): FastFeatureDetector;
    new(_0: number, _1: boolean, _2: FastFeatureDetector_DetectorType): FastFeatureDetector;
  };
  FontFace: {};
  putText1(_0: Mat, _1: EmbindString, _2: Point, _3: Scalar, _4: FontFace, _5: number, _6: number): Point;
  putText1(_0: Mat, _1: EmbindString, _2: Point, _3: Scalar, _4: FontFace, _5: number): Point;
  GFTTDetector: {
    new(_0: number, _1: number, _2: number, _3: number, _4: boolean, _5: number): GFTTDetector;
    new(_0: number, _1: number, _2: number, _3: number, _4: boolean): GFTTDetector;
    new(_0: number, _1: number, _2: number, _3: number): GFTTDetector;
    new(_0: number, _1: number, _2: number): GFTTDetector;
    new(_0: number, _1: number): GFTTDetector;
    new(_0: number): GFTTDetector;
    new(): GFTTDetector;
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: boolean, _6: number): GFTTDetector;
  };
  GraphicalCodeDetector: {};
  MSER: {
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number): MSER;
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): MSER;
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number): MSER;
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number): MSER;
    new(_0: number, _1: number, _2: number, _3: number, _4: number): MSER;
    new(_0: number, _1: number, _2: number, _3: number): MSER;
    new(_0: number, _1: number, _2: number): MSER;
    new(_0: number, _1: number): MSER;
    new(_0: number): MSER;
    new(): MSER;
  };
  MergeExposures: {};
  MergeDebevec: {
    new(): MergeDebevec;
  };
  MergeMertens: {
    new(_0: number, _1: number, _2: number): MergeMertens;
    new(_0: number, _1: number): MergeMertens;
    new(_0: number): MergeMertens;
    new(): MergeMertens;
  };
  MergeRobertson: {
    new(): MergeRobertson;
  };
  ORB: {
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number): ORB;
    new(_0: number, _1: number, _2: number, _3: number, _4: number): ORB;
    new(_0: number, _1: number, _2: number, _3: number): ORB;
    new(_0: number, _1: number, _2: number): ORB;
    new(_0: number, _1: number): ORB;
    new(_0: number): ORB;
    new(): ORB;
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: ORB_ScoreType, _7: number, _8: number): ORB;
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: ORB_ScoreType, _7: number): ORB;
    new(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: ORB_ScoreType): ORB;
  };
  QRCodeDetector: {
    new(): QRCodeDetector;
  };
  QRCodeDetectorAruco: {
    new(): QRCodeDetectorAruco;
    new(_0: QRCodeDetectorAruco_Params): QRCodeDetectorAruco;
  };
  QRCodeDetectorAruco_Params: {
    new(): QRCodeDetectorAruco_Params;
  };
  ReduceParams: {};
  reduce1(_0: Mat, _1: Mat, _2: ReduceParams): void;
  SimpleBlobDetector: {
    new(): SimpleBlobDetector;
    new(_0: SimpleBlobDetector_Params): SimpleBlobDetector;
  };
  SimpleBlobDetector_Params: {};
  Tonemap: {};
  TonemapDrago: {
    new(_0: number, _1: number, _2: number): TonemapDrago;
    new(_0: number, _1: number): TonemapDrago;
    new(_0: number): TonemapDrago;
    new(): TonemapDrago;
  };
  TonemapMantiuk: {
    new(_0: number, _1: number, _2: number): TonemapMantiuk;
    new(_0: number, _1: number): TonemapMantiuk;
    new(_0: number): TonemapMantiuk;
    new(): TonemapMantiuk;
  };
  TonemapReinhard: {
    new(_0: number, _1: number, _2: number, _3: number): TonemapReinhard;
    new(_0: number, _1: number, _2: number): TonemapReinhard;
    new(_0: number, _1: number): TonemapReinhard;
    new(_0: number): TonemapReinhard;
    new(): TonemapReinhard;
  };
  TrackerMIL: {
    new(): TrackerMIL;
    new(_0: TrackerMIL_Params): TrackerMIL;
  };
  TrackerMIL_Params: {};
  UsacParams: {
    new(): UsacParams;
  };
  estimateAffine2D1(_0: Mat, _1: Mat, _2: Mat, _3: UsacParams): Mat;
  findHomography1(_0: Mat, _1: Mat, _2: Mat, _3: UsacParams): Mat;
  solvePnPRansac1(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: Mat, _5: Mat, _6: Mat, _7: UsacParams): boolean;
  aruco_ArucoDetector: {
    new(_0: aruco_Dictionary, _1: aruco_DetectorParameters, _2: aruco_RefineParameters): aruco_ArucoDetector;
  };
  aruco_Board: {
    new(_0: MatVector, _1: aruco_Dictionary, _2: Mat): aruco_Board;
  };
  aruco_CharucoBoard: {
    new(_0: Size, _1: number, _2: number, _3: aruco_Dictionary, _4: Mat): aruco_CharucoBoard;
  };
  aruco_CharucoDetector: {
    new(_0: aruco_CharucoBoard, _1: aruco_CharucoParameters, _2: aruco_DetectorParameters, _3: aruco_RefineParameters): aruco_CharucoDetector;
  };
  aruco_CharucoParameters: {
    new(): aruco_CharucoParameters;
  };
  aruco_DetectorParameters: {
    new(): aruco_DetectorParameters;
  };
  aruco_Dictionary: {
    new(): aruco_Dictionary;
    new(_0: Mat, _1: number, _2: number): aruco_Dictionary;
    getBitsFromByteList(_0: aruco_Dictionary, _1: Mat, _2: number, _3: number): Mat;
    getBitsFromByteList(_0: aruco_Dictionary, _1: Mat, _2: number): Mat;
    getByteListFromBits(_0: aruco_Dictionary, _1: Mat): Mat;
  };
  extendDictionary(_0: number, _1: number, _2: aruco_Dictionary, _3: number): aruco_Dictionary;
  extendDictionary(_0: number, _1: number, _2: aruco_Dictionary): aruco_Dictionary;
  extendDictionary(_0: number, _1: number): aruco_Dictionary;
  generateImageMarker(_0: aruco_Dictionary, _1: number, _2: number, _3: Mat, _4: number): void;
  generateImageMarker(_0: aruco_Dictionary, _1: number, _2: number, _3: Mat): void;
  getPredefinedDictionary(_0: number): aruco_Dictionary;
  aruco_GridBoard: {
    new(_0: Size, _1: number, _2: number, _3: aruco_Dictionary, _4: Mat): aruco_GridBoard;
  };
  aruco_RefineParameters: {
    new(_0: number, _1: number, _2: boolean): aruco_RefineParameters;
  };
  barcode_BarcodeDetector: {
    new(): barcode_BarcodeDetector;
    new(_0: EmbindString): barcode_BarcodeDetector;
  };
  dnn_Net: {};
  readNet(_0: EmbindString, _1: EmbindString, _2: EmbindString, _3: number): dnn_Net;
  readNet(_0: EmbindString, _1: EmbindString, _2: EmbindString): dnn_Net;
  readNet(_0: EmbindString, _1: EmbindString): dnn_Net;
  readNet(_0: EmbindString): dnn_Net;
  readNet1(_0: EmbindString, _1: any, _2: any, _3: number): dnn_Net;
  readNet1(_0: EmbindString, _1: any, _2: any): dnn_Net;
  readNet1(_0: EmbindString, _1: any): dnn_Net;
  readNetFromONNX(_0: EmbindString, _1: number): dnn_Net;
  readNetFromONNX(_0: EmbindString): dnn_Net;
  readNetFromONNX1(_0: EmbindString, _1: number, _2: boolean): dnn_Net;
  readNetFromONNX2(_0: any, _1: number): dnn_Net;
  readNetFromONNX2(_0: any): dnn_Net;
  readNetFromTFLite(_0: EmbindString, _1: number): dnn_Net;
  readNetFromTFLite(_0: EmbindString): dnn_Net;
  readNetFromTFLite1(_0: any, _1: number): dnn_Net;
  readNetFromTFLite1(_0: any): dnn_Net;
  mcc_CChecker: {
    new(): mcc_CChecker;
  };
  mcc_CCheckerDetector: {
    new(): mcc_CCheckerDetector;
    new(_0: dnn_Net): mcc_CCheckerDetector;
  };
  mcc_DetectorParametersMCC: {
    new(): mcc_DetectorParametersMCC;
  };
  segmentation_IntelligentScissorsMB: {
    new(): segmentation_IntelligentScissorsMB;
  };
  ANNIndex_Distance: {DIST_EUCLIDEAN: ANNIndex_DistanceValue<0>, DIST_MANHATTAN: ANNIndex_DistanceValue<1>, DIST_ANGULAR: ANNIndex_DistanceValue<2>, DIST_HAMMING: ANNIndex_DistanceValue<3>, DIST_DOTPRODUCT: ANNIndex_DistanceValue<4>};
  AccessFlag: {ACCESS_READ: AccessFlagValue<16777216>, ACCESS_WRITE: AccessFlagValue<33554432>, ACCESS_RW: AccessFlagValue<50331648>, ACCESS_MASK: AccessFlagValue<50331648>, ACCESS_FAST: AccessFlagValue<67108864>};
  AdaptiveThresholdTypes: {ADAPTIVE_THRESH_MEAN_C: AdaptiveThresholdTypesValue<0>, ADAPTIVE_THRESH_GAUSSIAN_C: AdaptiveThresholdTypesValue<1>};
  GaussianBlur(_0: Mat, _1: Mat, _2: Size, _3: number, _4: number, _5: number, _6: AlgorithmHint): void;
  cvtColor(_0: Mat, _1: Mat, _2: number, _3: number, _4: AlgorithmHint): void;
  remap(_0: Mat, _1: Mat, _2: Mat, _3: Mat, _4: number, _5: number, _6: Scalar, _7: AlgorithmHint): void;
  warpAffine(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number, _5: number, _6: Scalar, _7: AlgorithmHint): void;
  warpPerspective(_0: Mat, _1: Mat, _2: Mat, _3: Size, _4: number, _5: number, _6: Scalar, _7: AlgorithmHint): void;
  AlgorithmHint: {ALGO_HINT_DEFAULT: AlgorithmHintValue<0>, ALGO_HINT_ACCURATE: AlgorithmHintValue<1>, ALGO_HINT_APPROX: AlgorithmHintValue<2>};
  AlphaCompositeOperations: {ALPHA_COMPOSITE_CLEAR: AlphaCompositeOperationsValue<0>, ALPHA_COMPOSITE_SOURCE: AlphaCompositeOperationsValue<1>, ALPHA_COMPOSITE_DEST: AlphaCompositeOperationsValue<2>, ALPHA_COMPOSITE_OVER: AlphaCompositeOperationsValue<3>, ALPHA_COMPOSITE_DEST_OVER: AlphaCompositeOperationsValue<4>, ALPHA_COMPOSITE_IN: AlphaCompositeOperationsValue<5>, ALPHA_COMPOSITE_DEST_IN: AlphaCompositeOperationsValue<6>, ALPHA_COMPOSITE_OUT: AlphaCompositeOperationsValue<7>, ALPHA_COMPOSITE_DEST_OUT: AlphaCompositeOperationsValue<8>, ALPHA_COMPOSITE_ATOP: AlphaCompositeOperationsValue<9>, ALPHA_COMPOSITE_DEST_ATOP: AlphaCompositeOperationsValue<10>, ALPHA_COMPOSITE_XOR: AlphaCompositeOperationsValue<11>, ALPHA_COMPOSITE_PLUS: AlphaCompositeOperationsValue<12>};
  BorderTypes: {BORDER_CONSTANT: BorderTypesValue<0>, BORDER_REPLICATE: BorderTypesValue<1>, BORDER_REFLECT: BorderTypesValue<2>, BORDER_WRAP: BorderTypesValue<3>, BORDER_REFLECT_101: BorderTypesValue<4>, BORDER_TRANSPARENT: BorderTypesValue<5>, BORDER_REFLECT101: BorderTypesValue<4>, BORDER_DEFAULT: BorderTypesValue<4>, BORDER_ISOLATED: BorderTypesValue<16>};
  CameraModel: {CALIB_MODEL_PINHOLE: CameraModelValue<0>, CALIB_MODEL_FISHEYE: CameraModelValue<1>};
  CirclesGridFinderParameters_GridType: {SYMMETRIC_GRID: CirclesGridFinderParameters_GridTypeValue<0>, ASYMMETRIC_GRID: CirclesGridFinderParameters_GridTypeValue<1>};
  CmpTypes: {CMP_EQ: CmpTypesValue<0>, CMP_GT: CmpTypesValue<1>, CMP_GE: CmpTypesValue<2>, CMP_LT: CmpTypesValue<3>, CMP_LE: CmpTypesValue<4>, CMP_NE: CmpTypesValue<5>};
  ColorConversionCodes: {COLOR_BGR2BGRA: ColorConversionCodesValue<0>, COLOR_RGB2RGBA: ColorConversionCodesValue<0>, COLOR_BGRA2BGR: ColorConversionCodesValue<1>, COLOR_RGBA2RGB: ColorConversionCodesValue<1>, COLOR_BGR2RGBA: ColorConversionCodesValue<2>, COLOR_RGB2BGRA: ColorConversionCodesValue<2>, COLOR_RGBA2BGR: ColorConversionCodesValue<3>, COLOR_BGRA2RGB: ColorConversionCodesValue<3>, COLOR_BGR2RGB: ColorConversionCodesValue<4>, COLOR_RGB2BGR: ColorConversionCodesValue<4>, COLOR_BGRA2RGBA: ColorConversionCodesValue<5>, COLOR_RGBA2BGRA: ColorConversionCodesValue<5>, COLOR_BGR2GRAY: ColorConversionCodesValue<6>, COLOR_RGB2GRAY: ColorConversionCodesValue<7>, COLOR_GRAY2BGR: ColorConversionCodesValue<8>, COLOR_GRAY2RGB: ColorConversionCodesValue<8>, COLOR_GRAY2BGRA: ColorConversionCodesValue<9>, COLOR_GRAY2RGBA: ColorConversionCodesValue<9>, COLOR_BGRA2GRAY: ColorConversionCodesValue<10>, COLOR_RGBA2GRAY: ColorConversionCodesValue<11>, COLOR_BGR2BGR565: ColorConversionCodesValue<12>, COLOR_RGB2BGR565: ColorConversionCodesValue<13>, COLOR_BGR5652BGR: ColorConversionCodesValue<14>, COLOR_BGR5652RGB: ColorConversionCodesValue<15>, COLOR_BGRA2BGR565: ColorConversionCodesValue<16>, COLOR_RGBA2BGR565: ColorConversionCodesValue<17>, COLOR_BGR5652BGRA: ColorConversionCodesValue<18>, COLOR_BGR5652RGBA: ColorConversionCodesValue<19>, COLOR_GRAY2BGR565: ColorConversionCodesValue<20>, COLOR_BGR5652GRAY: ColorConversionCodesValue<21>, COLOR_BGR2BGR555: ColorConversionCodesValue<22>, COLOR_RGB2BGR555: ColorConversionCodesValue<23>, COLOR_BGR5552BGR: ColorConversionCodesValue<24>, COLOR_BGR5552RGB: ColorConversionCodesValue<25>, COLOR_BGRA2BGR555: ColorConversionCodesValue<26>, COLOR_RGBA2BGR555: ColorConversionCodesValue<27>, COLOR_BGR5552BGRA: ColorConversionCodesValue<28>, COLOR_BGR5552RGBA: ColorConversionCodesValue<29>, COLOR_GRAY2BGR555: ColorConversionCodesValue<30>, COLOR_BGR5552GRAY: ColorConversionCodesValue<31>, COLOR_BGR2XYZ: ColorConversionCodesValue<32>, COLOR_RGB2XYZ: ColorConversionCodesValue<33>, COLOR_XYZ2BGR: ColorConversionCodesValue<34>, COLOR_XYZ2RGB: ColorConversionCodesValue<35>, COLOR_BGR2YCrCb: ColorConversionCodesValue<36>, COLOR_RGB2YCrCb: ColorConversionCodesValue<37>, COLOR_YCrCb2BGR: ColorConversionCodesValue<38>, COLOR_YCrCb2RGB: ColorConversionCodesValue<39>, COLOR_BGR2HSV: ColorConversionCodesValue<40>, COLOR_RGB2HSV: ColorConversionCodesValue<41>, COLOR_BGR2Lab: ColorConversionCodesValue<44>, COLOR_RGB2Lab: ColorConversionCodesValue<45>, COLOR_BGR2Luv: ColorConversionCodesValue<50>, COLOR_RGB2Luv: ColorConversionCodesValue<51>, COLOR_BGR2HLS: ColorConversionCodesValue<52>, COLOR_RGB2HLS: ColorConversionCodesValue<53>, COLOR_HSV2BGR: ColorConversionCodesValue<54>, COLOR_HSV2RGB: ColorConversionCodesValue<55>, COLOR_Lab2BGR: ColorConversionCodesValue<56>, COLOR_Lab2RGB: ColorConversionCodesValue<57>, COLOR_Luv2BGR: ColorConversionCodesValue<58>, COLOR_Luv2RGB: ColorConversionCodesValue<59>, COLOR_HLS2BGR: ColorConversionCodesValue<60>, COLOR_HLS2RGB: ColorConversionCodesValue<61>, COLOR_BGR2HSV_FULL: ColorConversionCodesValue<66>, COLOR_RGB2HSV_FULL: ColorConversionCodesValue<67>, COLOR_BGR2HLS_FULL: ColorConversionCodesValue<68>, COLOR_RGB2HLS_FULL: ColorConversionCodesValue<69>, COLOR_HSV2BGR_FULL: ColorConversionCodesValue<70>, COLOR_HSV2RGB_FULL: ColorConversionCodesValue<71>, COLOR_HLS2BGR_FULL: ColorConversionCodesValue<72>, COLOR_HLS2RGB_FULL: ColorConversionCodesValue<73>, COLOR_LBGR2Lab: ColorConversionCodesValue<74>, COLOR_LRGB2Lab: ColorConversionCodesValue<75>, COLOR_LBGR2Luv: ColorConversionCodesValue<76>, COLOR_LRGB2Luv: ColorConversionCodesValue<77>, COLOR_Lab2LBGR: ColorConversionCodesValue<78>, COLOR_Lab2LRGB: ColorConversionCodesValue<79>, COLOR_Luv2LBGR: ColorConversionCodesValue<80>, COLOR_Luv2LRGB: ColorConversionCodesValue<81>, COLOR_BGR2YUV: ColorConversionCodesValue<82>, COLOR_RGB2YUV: ColorConversionCodesValue<83>, COLOR_YUV2BGR: ColorConversionCodesValue<84>, COLOR_YUV2RGB: ColorConversionCodesValue<85>, COLOR_YUV2RGB_NV12: ColorConversionCodesValue<90>, COLOR_YUV2BGR_NV12: ColorConversionCodesValue<91>, COLOR_YUV2RGB_NV21: ColorConversionCodesValue<92>, COLOR_YUV2BGR_NV21: ColorConversionCodesValue<93>, COLOR_YUV420sp2RGB: ColorConversionCodesValue<92>, COLOR_YUV420sp2BGR: ColorConversionCodesValue<93>, COLOR_YUV2RGBA_NV12: ColorConversionCodesValue<94>, COLOR_YUV2BGRA_NV12: ColorConversionCodesValue<95>, COLOR_YUV2RGBA_NV21: ColorConversionCodesValue<96>, COLOR_YUV2BGRA_NV21: ColorConversionCodesValue<97>, COLOR_YUV420sp2RGBA: ColorConversionCodesValue<96>, COLOR_YUV420sp2BGRA: ColorConversionCodesValue<97>, COLOR_YUV2RGB_YV12: ColorConversionCodesValue<98>, COLOR_YUV2BGR_YV12: ColorConversionCodesValue<99>, COLOR_YUV2RGB_IYUV: ColorConversionCodesValue<100>, COLOR_YUV2BGR_IYUV: ColorConversionCodesValue<101>, COLOR_YUV2RGB_I420: ColorConversionCodesValue<100>, COLOR_YUV2BGR_I420: ColorConversionCodesValue<101>, COLOR_YUV420p2RGB: ColorConversionCodesValue<98>, COLOR_YUV420p2BGR: ColorConversionCodesValue<99>, COLOR_YUV2RGBA_YV12: ColorConversionCodesValue<102>, COLOR_YUV2BGRA_YV12: ColorConversionCodesValue<103>, COLOR_YUV2RGBA_IYUV: ColorConversionCodesValue<104>, COLOR_YUV2BGRA_IYUV: ColorConversionCodesValue<105>, COLOR_YUV2RGBA_I420: ColorConversionCodesValue<104>, COLOR_YUV2BGRA_I420: ColorConversionCodesValue<105>, COLOR_YUV420p2RGBA: ColorConversionCodesValue<102>, COLOR_YUV420p2BGRA: ColorConversionCodesValue<103>, COLOR_YUV2GRAY_420: ColorConversionCodesValue<106>, COLOR_YUV2GRAY_NV21: ColorConversionCodesValue<106>, COLOR_YUV2GRAY_NV12: ColorConversionCodesValue<106>, COLOR_YUV2GRAY_YV12: ColorConversionCodesValue<106>, COLOR_YUV2GRAY_IYUV: ColorConversionCodesValue<106>, COLOR_YUV2GRAY_I420: ColorConversionCodesValue<106>, COLOR_YUV420sp2GRAY: ColorConversionCodesValue<106>, COLOR_YUV420p2GRAY: ColorConversionCodesValue<106>, COLOR_YUV2RGB_UYVY: ColorConversionCodesValue<107>, COLOR_YUV2BGR_UYVY: ColorConversionCodesValue<108>, COLOR_YUV2RGB_Y422: ColorConversionCodesValue<107>, COLOR_YUV2BGR_Y422: ColorConversionCodesValue<108>, COLOR_YUV2RGB_UYNV: ColorConversionCodesValue<107>, COLOR_YUV2BGR_UYNV: ColorConversionCodesValue<108>, COLOR_YUV2RGBA_UYVY: ColorConversionCodesValue<111>, COLOR_YUV2BGRA_UYVY: ColorConversionCodesValue<112>, COLOR_YUV2RGBA_Y422: ColorConversionCodesValue<111>, COLOR_YUV2BGRA_Y422: ColorConversionCodesValue<112>, COLOR_YUV2RGBA_UYNV: ColorConversionCodesValue<111>, COLOR_YUV2BGRA_UYNV: ColorConversionCodesValue<112>, COLOR_YUV2RGB_YUY2: ColorConversionCodesValue<115>, COLOR_YUV2BGR_YUY2: ColorConversionCodesValue<116>, COLOR_YUV2RGB_YVYU: ColorConversionCodesValue<117>, COLOR_YUV2BGR_YVYU: ColorConversionCodesValue<118>, COLOR_YUV2RGB_YUYV: ColorConversionCodesValue<115>, COLOR_YUV2BGR_YUYV: ColorConversionCodesValue<116>, COLOR_YUV2RGB_YUNV: ColorConversionCodesValue<115>, COLOR_YUV2BGR_YUNV: ColorConversionCodesValue<116>, COLOR_YUV2RGBA_YUY2: ColorConversionCodesValue<119>, COLOR_YUV2BGRA_YUY2: ColorConversionCodesValue<120>, COLOR_YUV2RGBA_YVYU: ColorConversionCodesValue<121>, COLOR_YUV2BGRA_YVYU: ColorConversionCodesValue<122>, COLOR_YUV2RGBA_YUYV: ColorConversionCodesValue<119>, COLOR_YUV2BGRA_YUYV: ColorConversionCodesValue<120>, COLOR_YUV2RGBA_YUNV: ColorConversionCodesValue<119>, COLOR_YUV2BGRA_YUNV: ColorConversionCodesValue<120>, COLOR_YUV2GRAY_UYVY: ColorConversionCodesValue<123>, COLOR_YUV2GRAY_YUY2: ColorConversionCodesValue<124>, COLOR_YUV2GRAY_Y422: ColorConversionCodesValue<123>, COLOR_YUV2GRAY_UYNV: ColorConversionCodesValue<123>, COLOR_YUV2GRAY_YVYU: ColorConversionCodesValue<124>, COLOR_YUV2GRAY_YUYV: ColorConversionCodesValue<124>, COLOR_YUV2GRAY_YUNV: ColorConversionCodesValue<124>, COLOR_RGBA2mRGBA: ColorConversionCodesValue<125>, COLOR_mRGBA2RGBA: ColorConversionCodesValue<126>, COLOR_RGB2YUV_I420: ColorConversionCodesValue<127>, COLOR_BGR2YUV_I420: ColorConversionCodesValue<128>, COLOR_RGB2YUV_IYUV: ColorConversionCodesValue<127>, COLOR_BGR2YUV_IYUV: ColorConversionCodesValue<128>, COLOR_RGBA2YUV_I420: ColorConversionCodesValue<129>, COLOR_BGRA2YUV_I420: ColorConversionCodesValue<130>, COLOR_RGBA2YUV_IYUV: ColorConversionCodesValue<129>, COLOR_BGRA2YUV_IYUV: ColorConversionCodesValue<130>, COLOR_RGB2YUV_YV12: ColorConversionCodesValue<131>, COLOR_BGR2YUV_YV12: ColorConversionCodesValue<132>, COLOR_RGBA2YUV_YV12: ColorConversionCodesValue<133>, COLOR_BGRA2YUV_YV12: ColorConversionCodesValue<134>, COLOR_BayerBG2BGR: ColorConversionCodesValue<46>, COLOR_BayerGB2BGR: ColorConversionCodesValue<47>, COLOR_BayerRG2BGR: ColorConversionCodesValue<48>, COLOR_BayerGR2BGR: ColorConversionCodesValue<49>, COLOR_BayerRGGB2BGR: ColorConversionCodesValue<46>, COLOR_BayerGRBG2BGR: ColorConversionCodesValue<47>, COLOR_BayerBGGR2BGR: ColorConversionCodesValue<48>, COLOR_BayerGBRG2BGR: ColorConversionCodesValue<49>, COLOR_BayerRGGB2RGB: ColorConversionCodesValue<48>, COLOR_BayerGRBG2RGB: ColorConversionCodesValue<49>, COLOR_BayerBGGR2RGB: ColorConversionCodesValue<46>, COLOR_BayerGBRG2RGB: ColorConversionCodesValue<47>, COLOR_BayerBG2RGB: ColorConversionCodesValue<48>, COLOR_BayerGB2RGB: ColorConversionCodesValue<49>, COLOR_BayerRG2RGB: ColorConversionCodesValue<46>, COLOR_BayerGR2RGB: ColorConversionCodesValue<47>, COLOR_BayerBG2GRAY: ColorConversionCodesValue<86>, COLOR_BayerGB2GRAY: ColorConversionCodesValue<87>, COLOR_BayerRG2GRAY: ColorConversionCodesValue<88>, COLOR_BayerGR2GRAY: ColorConversionCodesValue<89>, COLOR_BayerRGGB2GRAY: ColorConversionCodesValue<86>, COLOR_BayerGRBG2GRAY: ColorConversionCodesValue<87>, COLOR_BayerBGGR2GRAY: ColorConversionCodesValue<88>, COLOR_BayerGBRG2GRAY: ColorConversionCodesValue<89>, COLOR_BayerBG2BGR_VNG: ColorConversionCodesValue<62>, COLOR_BayerGB2BGR_VNG: ColorConversionCodesValue<63>, COLOR_BayerRG2BGR_VNG: ColorConversionCodesValue<64>, COLOR_BayerGR2BGR_VNG: ColorConversionCodesValue<65>, COLOR_BayerRGGB2BGR_VNG: ColorConversionCodesValue<62>, COLOR_BayerGRBG2BGR_VNG: ColorConversionCodesValue<63>, COLOR_BayerBGGR2BGR_VNG: ColorConversionCodesValue<64>, COLOR_BayerGBRG2BGR_VNG: ColorConversionCodesValue<65>, COLOR_BayerRGGB2RGB_VNG: ColorConversionCodesValue<64>, COLOR_BayerGRBG2RGB_VNG: ColorConversionCodesValue<65>, COLOR_BayerBGGR2RGB_VNG: ColorConversionCodesValue<62>, COLOR_BayerGBRG2RGB_VNG: ColorConversionCodesValue<63>, COLOR_BayerBG2RGB_VNG: ColorConversionCodesValue<64>, COLOR_BayerGB2RGB_VNG: ColorConversionCodesValue<65>, COLOR_BayerRG2RGB_VNG: ColorConversionCodesValue<62>, COLOR_BayerGR2RGB_VNG: ColorConversionCodesValue<63>, COLOR_BayerBG2BGR_EA: ColorConversionCodesValue<135>, COLOR_BayerGB2BGR_EA: ColorConversionCodesValue<136>, COLOR_BayerRG2BGR_EA: ColorConversionCodesValue<137>, COLOR_BayerGR2BGR_EA: ColorConversionCodesValue<138>, COLOR_BayerRGGB2BGR_EA: ColorConversionCodesValue<135>, COLOR_BayerGRBG2BGR_EA: ColorConversionCodesValue<136>, COLOR_BayerBGGR2BGR_EA: ColorConversionCodesValue<137>, COLOR_BayerGBRG2BGR_EA: ColorConversionCodesValue<138>, COLOR_BayerRGGB2RGB_EA: ColorConversionCodesValue<137>, COLOR_BayerGRBG2RGB_EA: ColorConversionCodesValue<138>, COLOR_BayerBGGR2RGB_EA: ColorConversionCodesValue<135>, COLOR_BayerGBRG2RGB_EA: ColorConversionCodesValue<136>, COLOR_BayerBG2RGB_EA: ColorConversionCodesValue<137>, COLOR_BayerGB2RGB_EA: ColorConversionCodesValue<138>, COLOR_BayerRG2RGB_EA: ColorConversionCodesValue<135>, COLOR_BayerGR2RGB_EA: ColorConversionCodesValue<136>, COLOR_BayerBG2BGRA: ColorConversionCodesValue<139>, COLOR_BayerGB2BGRA: ColorConversionCodesValue<140>, COLOR_BayerRG2BGRA: ColorConversionCodesValue<141>, COLOR_BayerGR2BGRA: ColorConversionCodesValue<142>, COLOR_BayerRGGB2BGRA: ColorConversionCodesValue<139>, COLOR_BayerGRBG2BGRA: ColorConversionCodesValue<140>, COLOR_BayerBGGR2BGRA: ColorConversionCodesValue<141>, COLOR_BayerGBRG2BGRA: ColorConversionCodesValue<142>, COLOR_BayerRGGB2RGBA: ColorConversionCodesValue<141>, COLOR_BayerGRBG2RGBA: ColorConversionCodesValue<142>, COLOR_BayerBGGR2RGBA: ColorConversionCodesValue<139>, COLOR_BayerGBRG2RGBA: ColorConversionCodesValue<140>, COLOR_BayerBG2RGBA: ColorConversionCodesValue<141>, COLOR_BayerGB2RGBA: ColorConversionCodesValue<142>, COLOR_BayerRG2RGBA: ColorConversionCodesValue<139>, COLOR_BayerGR2RGBA: ColorConversionCodesValue<140>, COLOR_RGB2YUV_UYVY: ColorConversionCodesValue<143>, COLOR_BGR2YUV_UYVY: ColorConversionCodesValue<144>, COLOR_RGB2YUV_Y422: ColorConversionCodesValue<143>, COLOR_BGR2YUV_Y422: ColorConversionCodesValue<144>, COLOR_RGB2YUV_UYNV: ColorConversionCodesValue<143>, COLOR_BGR2YUV_UYNV: ColorConversionCodesValue<144>, COLOR_RGBA2YUV_UYVY: ColorConversionCodesValue<145>, COLOR_BGRA2YUV_UYVY: ColorConversionCodesValue<146>, COLOR_RGBA2YUV_Y422: ColorConversionCodesValue<145>, COLOR_BGRA2YUV_Y422: ColorConversionCodesValue<146>, COLOR_RGBA2YUV_UYNV: ColorConversionCodesValue<145>, COLOR_BGRA2YUV_UYNV: ColorConversionCodesValue<146>, COLOR_RGB2YUV_YUY2: ColorConversionCodesValue<147>, COLOR_BGR2YUV_YUY2: ColorConversionCodesValue<148>, COLOR_RGB2YUV_YVYU: ColorConversionCodesValue<149>, COLOR_BGR2YUV_YVYU: ColorConversionCodesValue<150>, COLOR_RGB2YUV_YUYV: ColorConversionCodesValue<147>, COLOR_BGR2YUV_YUYV: ColorConversionCodesValue<148>, COLOR_RGB2YUV_YUNV: ColorConversionCodesValue<147>, COLOR_BGR2YUV_YUNV: ColorConversionCodesValue<148>, COLOR_RGBA2YUV_YUY2: ColorConversionCodesValue<151>, COLOR_BGRA2YUV_YUY2: ColorConversionCodesValue<152>, COLOR_RGBA2YUV_YVYU: ColorConversionCodesValue<153>, COLOR_BGRA2YUV_YVYU: ColorConversionCodesValue<154>, COLOR_RGBA2YUV_YUYV: ColorConversionCodesValue<151>, COLOR_BGRA2YUV_YUYV: ColorConversionCodesValue<152>, COLOR_RGBA2YUV_YUNV: ColorConversionCodesValue<151>, COLOR_BGRA2YUV_YUNV: ColorConversionCodesValue<152>, COLOR_BGR2Oklab: ColorConversionCodesValue<155>, COLOR_RGB2Oklab: ColorConversionCodesValue<156>, COLOR_Oklab2BGR: ColorConversionCodesValue<157>, COLOR_Oklab2RGB: ColorConversionCodesValue<158>, COLOR_COLORCVT_MAX: ColorConversionCodesValue<159>};
  ColormapTypes: {COLORMAP_AUTUMN: ColormapTypesValue<0>, COLORMAP_BONE: ColormapTypesValue<1>, COLORMAP_JET: ColormapTypesValue<2>, COLORMAP_WINTER: ColormapTypesValue<3>, COLORMAP_RAINBOW: ColormapTypesValue<4>, COLORMAP_OCEAN: ColormapTypesValue<5>, COLORMAP_SUMMER: ColormapTypesValue<6>, COLORMAP_SPRING: ColormapTypesValue<7>, COLORMAP_COOL: ColormapTypesValue<8>, COLORMAP_HSV: ColormapTypesValue<9>, COLORMAP_PINK: ColormapTypesValue<10>, COLORMAP_HOT: ColormapTypesValue<11>, COLORMAP_PARULA: ColormapTypesValue<12>, COLORMAP_MAGMA: ColormapTypesValue<13>, COLORMAP_INFERNO: ColormapTypesValue<14>, COLORMAP_PLASMA: ColormapTypesValue<15>, COLORMAP_VIRIDIS: ColormapTypesValue<16>, COLORMAP_CIVIDIS: ColormapTypesValue<17>, COLORMAP_TWILIGHT: ColormapTypesValue<18>, COLORMAP_TWILIGHT_SHIFTED: ColormapTypesValue<19>, COLORMAP_TURBO: ColormapTypesValue<20>, COLORMAP_DEEPGREEN: ColormapTypesValue<21>};
  ConnectedComponentsAlgorithmsTypes: {CCL_DEFAULT: ConnectedComponentsAlgorithmsTypesValue<-1>, CCL_WU: ConnectedComponentsAlgorithmsTypesValue<0>, CCL_GRANA: ConnectedComponentsAlgorithmsTypesValue<1>, CCL_BOLELLI: ConnectedComponentsAlgorithmsTypesValue<2>, CCL_SAUF: ConnectedComponentsAlgorithmsTypesValue<3>, CCL_BBDT: ConnectedComponentsAlgorithmsTypesValue<4>, CCL_SPAGHETTI: ConnectedComponentsAlgorithmsTypesValue<5>};
  ConnectedComponentsTypes: {CC_STAT_LEFT: ConnectedComponentsTypesValue<0>, CC_STAT_TOP: ConnectedComponentsTypesValue<1>, CC_STAT_WIDTH: ConnectedComponentsTypesValue<2>, CC_STAT_HEIGHT: ConnectedComponentsTypesValue<3>, CC_STAT_AREA: ConnectedComponentsTypesValue<4>, CC_STAT_MAX: ConnectedComponentsTypesValue<5>};
  ContourApproximationModes: {CHAIN_CODE: ContourApproximationModesValue<0>, CHAIN_APPROX_NONE: ContourApproximationModesValue<1>, CHAIN_APPROX_SIMPLE: ContourApproximationModesValue<2>, CHAIN_APPROX_TC89_L1: ContourApproximationModesValue<3>, CHAIN_APPROX_TC89_KCOS: ContourApproximationModesValue<4>, LINK_RUNS: ContourApproximationModesValue<5>};
  CovarFlags: {COVAR_SCRAMBLED: CovarFlagsValue<0>, COVAR_NORMAL: CovarFlagsValue<1>, COVAR_USE_AVG: CovarFlagsValue<2>, COVAR_SCALE: CovarFlagsValue<4>, COVAR_ROWS: CovarFlagsValue<8>, COVAR_COLS: CovarFlagsValue<16>};
  DataLayout: {DATA_LAYOUT_UNKNOWN: DataLayoutValue<0>, DATA_LAYOUT_ND: DataLayoutValue<1>, DATA_LAYOUT_NCHW: DataLayoutValue<2>, DATA_LAYOUT_NCDHW: DataLayoutValue<3>, DATA_LAYOUT_NHWC: DataLayoutValue<4>, DATA_LAYOUT_NDHWC: DataLayoutValue<5>, DATA_LAYOUT_PLANAR: DataLayoutValue<6>, DATA_LAYOUT_BLOCK: DataLayoutValue<7>, DNN_LAYOUT_UNKNOWN: DataLayoutValue<0>, DNN_LAYOUT_ND: DataLayoutValue<1>, DNN_LAYOUT_NCHW: DataLayoutValue<2>, DNN_LAYOUT_NCDHW: DataLayoutValue<3>, DNN_LAYOUT_NHWC: DataLayoutValue<4>, DNN_LAYOUT_NDHWC: DataLayoutValue<5>, DNN_LAYOUT_PLANAR: DataLayoutValue<6>, DNN_LAYOUT_BLOCK: DataLayoutValue<7>};
  DecompTypes: {DECOMP_LU: DecompTypesValue<0>, DECOMP_SVD: DecompTypesValue<1>, DECOMP_EIG: DecompTypesValue<2>, DECOMP_CHOLESKY: DecompTypesValue<3>, DECOMP_QR: DecompTypesValue<4>, DECOMP_NORMAL: DecompTypesValue<16>};
  DescriptorMatcher_MatcherType: {FLANNBASED: DescriptorMatcher_MatcherTypeValue<1>, BRUTEFORCE: DescriptorMatcher_MatcherTypeValue<2>, BRUTEFORCE_L1: DescriptorMatcher_MatcherTypeValue<3>, BRUTEFORCE_HAMMING: DescriptorMatcher_MatcherTypeValue<4>, BRUTEFORCE_HAMMINGLUT: DescriptorMatcher_MatcherTypeValue<5>, BRUTEFORCE_SL2: DescriptorMatcher_MatcherTypeValue<6>};
  DftFlags: {DFT_INVERSE: DftFlagsValue<1>, DFT_SCALE: DftFlagsValue<2>, DFT_ROWS: DftFlagsValue<4>, DFT_COMPLEX_OUTPUT: DftFlagsValue<16>, DFT_REAL_OUTPUT: DftFlagsValue<32>, DFT_COMPLEX_INPUT: DftFlagsValue<64>, DCT_INVERSE: DftFlagsValue<1>, DCT_ROWS: DftFlagsValue<4>};
  DistanceTransformLabelTypes: {DIST_LABEL_CCOMP: DistanceTransformLabelTypesValue<0>, DIST_LABEL_PIXEL: DistanceTransformLabelTypesValue<1>};
  DistanceTransformMasks: {DIST_MASK_3: DistanceTransformMasksValue<3>, DIST_MASK_5: DistanceTransformMasksValue<5>, DIST_MASK_PRECISE: DistanceTransformMasksValue<0>};
  DistanceTypes: {DIST_USER: DistanceTypesValue<-1>, DIST_L1: DistanceTypesValue<1>, DIST_L2: DistanceTypesValue<2>, DIST_C: DistanceTypesValue<3>, DIST_L12: DistanceTypesValue<4>, DIST_FAIR: DistanceTypesValue<5>, DIST_WELSCH: DistanceTypesValue<6>, DIST_HUBER: DistanceTypesValue<7>};
  drawKeypoints(_0: Mat, _1: KeyPointVector, _2: Mat, _3: Scalar, _4: DrawMatchesFlags): void;
  drawMatches(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: Scalar, _7: Scalar, _8: any, _9: DrawMatchesFlags): void;
  drawMatches1(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVector, _5: Mat, _6: number, _7: Scalar, _8: Scalar, _9: any, _10: DrawMatchesFlags): void;
  drawMatchesKnn(_0: Mat, _1: KeyPointVector, _2: Mat, _3: KeyPointVector, _4: DMatchVectorVector, _5: Mat, _6: Scalar, _7: Scalar, _8: CharVectorVector, _9: DrawMatchesFlags): void;
  DrawMatchesFlags: {DEFAULT: DrawMatchesFlagsValue<0>, DRAW_OVER_OUTIMG: DrawMatchesFlagsValue<1>, NOT_DRAW_SINGLE_POINTS: DrawMatchesFlagsValue<2>, DRAW_RICH_KEYPOINTS: DrawMatchesFlagsValue<4>};
  FaceRecognizerSF_DisType: {FR_COSINE: FaceRecognizerSF_DisTypeValue<0>, FR_NORM_L2: FaceRecognizerSF_DisTypeValue<1>};
  FastFeatureDetector_DetectorType: {TYPE_5_8: FastFeatureDetector_DetectorTypeValue<0>, TYPE_7_12: FastFeatureDetector_DetectorTypeValue<1>, TYPE_9_16: FastFeatureDetector_DetectorTypeValue<2>};
  FileStorage_Mode: {READ: FileStorage_ModeValue<0>, WRITE: FileStorage_ModeValue<1>, APPEND: FileStorage_ModeValue<2>, MEMORY: FileStorage_ModeValue<4>, FORMAT_MASK: FileStorage_ModeValue<56>, FORMAT_AUTO: FileStorage_ModeValue<0>, FORMAT_XML: FileStorage_ModeValue<8>, FORMAT_YAML: FileStorage_ModeValue<16>, FORMAT_JSON: FileStorage_ModeValue<24>, FORMAT_YAML_1_0: FileStorage_ModeValue<32>, BASE64: FileStorage_ModeValue<64>, WRITE_BASE64: FileStorage_ModeValue<65>};
  FileStorage_State: {UNDEFINED: FileStorage_StateValue<0>, VALUE_EXPECTED: FileStorage_StateValue<1>, NAME_EXPECTED: FileStorage_StateValue<2>, INSIDE_MAP: FileStorage_StateValue<4>};
  FloodFillFlags: {FLOODFILL_FIXED_RANGE: FloodFillFlagsValue<65536>, FLOODFILL_MASK_ONLY: FloodFillFlagsValue<131072>};
  Formatter_FormatType: {FMT_DEFAULT: Formatter_FormatTypeValue<0>, FMT_MATLAB: Formatter_FormatTypeValue<1>, FMT_CSV: Formatter_FormatTypeValue<2>, FMT_PYTHON: Formatter_FormatTypeValue<3>, FMT_NUMPY: Formatter_FormatTypeValue<4>, FMT_C: Formatter_FormatTypeValue<5>};
  GemmFlags: {GEMM_1_T: GemmFlagsValue<1>, GEMM_2_T: GemmFlagsValue<2>, GEMM_3_T: GemmFlagsValue<4>};
  GrabCutClasses: {GC_BGD: GrabCutClassesValue<0>, GC_FGD: GrabCutClassesValue<1>, GC_PR_BGD: GrabCutClassesValue<2>, GC_PR_FGD: GrabCutClassesValue<3>};
  GrabCutModes: {GC_INIT_WITH_RECT: GrabCutModesValue<0>, GC_INIT_WITH_MASK: GrabCutModesValue<1>, GC_EVAL: GrabCutModesValue<2>, GC_EVAL_FREEZE_MODEL: GrabCutModesValue<3>};
  HandEyeCalibrationMethod: {CALIB_HAND_EYE_TSAI: HandEyeCalibrationMethodValue<0>, CALIB_HAND_EYE_PARK: HandEyeCalibrationMethodValue<1>, CALIB_HAND_EYE_HORAUD: HandEyeCalibrationMethodValue<2>, CALIB_HAND_EYE_ANDREFF: HandEyeCalibrationMethodValue<3>, CALIB_HAND_EYE_DANIILIDIS: HandEyeCalibrationMethodValue<4>};
  HersheyFonts: {FONT_HERSHEY_SIMPLEX: HersheyFontsValue<0>, FONT_HERSHEY_PLAIN: HersheyFontsValue<1>, FONT_HERSHEY_DUPLEX: HersheyFontsValue<2>, FONT_HERSHEY_COMPLEX: HersheyFontsValue<3>, FONT_HERSHEY_TRIPLEX: HersheyFontsValue<4>, FONT_HERSHEY_COMPLEX_SMALL: HersheyFontsValue<5>, FONT_HERSHEY_SCRIPT_SIMPLEX: HersheyFontsValue<6>, FONT_HERSHEY_SCRIPT_COMPLEX: HersheyFontsValue<7>, FONT_ITALIC: HersheyFontsValue<16>};
  HistCompMethods: {HISTCMP_CORREL: HistCompMethodsValue<0>, HISTCMP_CHISQR: HistCompMethodsValue<1>, HISTCMP_INTERSECT: HistCompMethodsValue<2>, HISTCMP_BHATTACHARYYA: HistCompMethodsValue<3>, HISTCMP_HELLINGER: HistCompMethodsValue<3>, HISTCMP_CHISQR_ALT: HistCompMethodsValue<4>, HISTCMP_KL_DIV: HistCompMethodsValue<5>};
  HoughModes: {HOUGH_STANDARD: HoughModesValue<0>, HOUGH_PROBABILISTIC: HoughModesValue<1>, HOUGH_MULTI_SCALE: HoughModesValue<2>, HOUGH_GRADIENT: HoughModesValue<3>, HOUGH_GRADIENT_ALT: HoughModesValue<4>};
  InterpolationFlags: {INTER_NEAREST: InterpolationFlagsValue<0>, INTER_LINEAR: InterpolationFlagsValue<1>, INTER_CUBIC: InterpolationFlagsValue<2>, INTER_AREA: InterpolationFlagsValue<3>, INTER_LANCZOS4: InterpolationFlagsValue<4>, INTER_LINEAR_EXACT: InterpolationFlagsValue<5>, INTER_NEAREST_EXACT: InterpolationFlagsValue<6>, INTER_MAX: InterpolationFlagsValue<7>, WARP_FILL_OUTLIERS: InterpolationFlagsValue<8>, WARP_INVERSE_MAP: InterpolationFlagsValue<16>, WARP_RELATIVE_MAP: InterpolationFlagsValue<32>};
  InterpolationMasks: {INTER_BITS: InterpolationMasksValue<5>, INTER_BITS2: InterpolationMasksValue<10>, INTER_TAB_SIZE: InterpolationMasksValue<32>, INTER_TAB_SIZE2: InterpolationMasksValue<1024>};
  KmeansFlags: {KMEANS_RANDOM_CENTERS: KmeansFlagsValue<0>, KMEANS_PP_CENTERS: KmeansFlagsValue<2>, KMEANS_USE_INITIAL_LABELS: KmeansFlagsValue<1>};
  LightGlueNormalization: {LG_NORM_MODEL: LightGlueNormalizationValue<0>, LG_NORM_MAX_SIDE: LightGlueNormalizationValue<1>};
  LightGlueType: {LG_ALIKED: LightGlueTypeValue<0>, LG_DISK: LightGlueTypeValue<1>};
  LineSegmentDetectorModes: {LSD_REFINE_NONE: LineSegmentDetectorModesValue<0>, LSD_REFINE_STD: LineSegmentDetectorModesValue<1>, LSD_REFINE_ADV: LineSegmentDetectorModesValue<2>};
  LineTypes: {FILLED: LineTypesValue<-1>, LINE_4: LineTypesValue<4>, LINE_8: LineTypesValue<8>, LINE_AA: LineTypesValue<16>};
  LocalOptimMethod: {LOCAL_OPTIM_NULL: LocalOptimMethodValue<0>, LOCAL_OPTIM_INNER_LO: LocalOptimMethodValue<1>, LOCAL_OPTIM_INNER_AND_ITER_LO: LocalOptimMethodValue<2>, LOCAL_OPTIM_GC: LocalOptimMethodValue<3>, LOCAL_OPTIM_SIGMA: LocalOptimMethodValue<4>};
  MSTAlgorithm: {MST_PRIM: MSTAlgorithmValue<0>, MST_KRUSKAL: MSTAlgorithmValue<1>};
  MarkerTypes: {MARKER_CROSS: MarkerTypesValue<0>, MARKER_TILTED_CROSS: MarkerTypesValue<1>, MARKER_STAR: MarkerTypesValue<2>, MARKER_DIAMOND: MarkerTypesValue<3>, MARKER_SQUARE: MarkerTypesValue<4>, MARKER_TRIANGLE_UP: MarkerTypesValue<5>, MARKER_TRIANGLE_DOWN: MarkerTypesValue<6>};
  MatrixType: {AUTO: MatrixTypeValue<0>, DENSE: MatrixTypeValue<1>, SPARSE: MatrixTypeValue<2>};
  MorphShapes: {MORPH_RECT: MorphShapesValue<0>, MORPH_CROSS: MorphShapesValue<1>, MORPH_ELLIPSE: MorphShapesValue<2>, MORPH_DIAMOND: MorphShapesValue<3>};
  MorphTypes: {MORPH_ERODE: MorphTypesValue<0>, MORPH_DILATE: MorphTypesValue<1>, MORPH_OPEN: MorphTypesValue<2>, MORPH_CLOSE: MorphTypesValue<3>, MORPH_GRADIENT: MorphTypesValue<4>, MORPH_TOPHAT: MorphTypesValue<5>, MORPH_BLACKHAT: MorphTypesValue<6>, MORPH_HITMISS: MorphTypesValue<7>};
  NeighborSearchMethod: {NEIGH_FLANN_KNN: NeighborSearchMethodValue<0>, NEIGH_GRID: NeighborSearchMethodValue<1>, NEIGH_FLANN_RADIUS: NeighborSearchMethodValue<2>};
  NormTypes: {NORM_INF: NormTypesValue<1>, NORM_L1: NormTypesValue<2>, NORM_L2: NormTypesValue<4>, NORM_L2SQR: NormTypesValue<5>, NORM_HAMMING: NormTypesValue<6>, NORM_HAMMING2: NormTypesValue<7>, NORM_TYPE_MASK: NormTypesValue<7>, NORM_RELATIVE: NormTypesValue<8>, NORM_MINMAX: NormTypesValue<32>};
  ORB_ScoreType: {HARRIS_SCORE: ORB_ScoreTypeValue<0>, FAST_SCORE: ORB_ScoreTypeValue<1>};
  PCA_Flags: {DATA_AS_ROW: PCA_FlagsValue<0>, DATA_AS_COL: PCA_FlagsValue<1>, USE_AVG: PCA_FlagsValue<2>};
  Param: {INT: ParamValue<0>, BOOLEAN: ParamValue<1>, REAL: ParamValue<2>, STRING: ParamValue<3>, MAT: ParamValue<4>, MAT_VECTOR: ParamValue<5>, ALGORITHM: ParamValue<6>, FLOAT: ParamValue<7>, UNSIGNED_INT: ParamValue<8>, UINT64: ParamValue<9>, UCHAR: ParamValue<11>, SCALAR: ParamValue<12>};
  PolishingMethod: {NONE_POLISHER: PolishingMethodValue<0>, LSQ_POLISHER: PolishingMethodValue<1>, MAGSAC: PolishingMethodValue<2>, COV_POLISHER: PolishingMethodValue<3>};
  putText1(_0: Mat, _1: EmbindString, _2: Point, _3: Scalar, _4: FontFace, _5: number, _6: number, _7: PutTextFlags, _8: Range): Point;
  putText1(_0: Mat, _1: EmbindString, _2: Point, _3: Scalar, _4: FontFace, _5: number, _6: number, _7: PutTextFlags): Point;
  PutTextFlags: {PUT_TEXT_ALIGN_LEFT: PutTextFlagsValue<0>, PUT_TEXT_ALIGN_CENTER: PutTextFlagsValue<1>, PUT_TEXT_ALIGN_RIGHT: PutTextFlagsValue<2>, PUT_TEXT_ALIGN_MASK: PutTextFlagsValue<3>, PUT_TEXT_ORIGIN_TL: PutTextFlagsValue<0>, PUT_TEXT_ORIGIN_BL: PutTextFlagsValue<32>, PUT_TEXT_WRAP: PutTextFlagsValue<128>};
  QRCodeEncoder_CorrectionLevel: {CORRECT_LEVEL_L: QRCodeEncoder_CorrectionLevelValue<0>, CORRECT_LEVEL_M: QRCodeEncoder_CorrectionLevelValue<1>, CORRECT_LEVEL_Q: QRCodeEncoder_CorrectionLevelValue<2>, CORRECT_LEVEL_H: QRCodeEncoder_CorrectionLevelValue<3>};
  QRCodeEncoder_ECIEncodings: {ECI_SHIFT_JIS: QRCodeEncoder_ECIEncodingsValue<20>, ECI_UTF8: QRCodeEncoder_ECIEncodingsValue<26>};
  QRCodeEncoder_EncodeMode: {MODE_AUTO: QRCodeEncoder_EncodeModeValue<-1>, MODE_NUMERIC: QRCodeEncoder_EncodeModeValue<1>, MODE_ALPHANUMERIC: QRCodeEncoder_EncodeModeValue<2>, MODE_BYTE: QRCodeEncoder_EncodeModeValue<4>, MODE_ECI: QRCodeEncoder_EncodeModeValue<7>, MODE_KANJI: QRCodeEncoder_EncodeModeValue<8>, MODE_STRUCTURED_APPEND: QRCodeEncoder_EncodeModeValue<3>};
  QuatAssumeType: {QUAT_ASSUME_NOT_UNIT: QuatAssumeTypeValue<0>, QUAT_ASSUME_UNIT: QuatAssumeTypeValue<1>};
  QuatEnum_EulerAnglesType: {INT_XYZ: QuatEnum_EulerAnglesTypeValue<0>, INT_XZY: QuatEnum_EulerAnglesTypeValue<1>, INT_YXZ: QuatEnum_EulerAnglesTypeValue<2>, INT_YZX: QuatEnum_EulerAnglesTypeValue<3>, INT_ZXY: QuatEnum_EulerAnglesTypeValue<4>, INT_ZYX: QuatEnum_EulerAnglesTypeValue<5>, INT_XYX: QuatEnum_EulerAnglesTypeValue<6>, INT_XZX: QuatEnum_EulerAnglesTypeValue<7>, INT_YXY: QuatEnum_EulerAnglesTypeValue<8>, INT_YZY: QuatEnum_EulerAnglesTypeValue<9>, INT_ZXZ: QuatEnum_EulerAnglesTypeValue<10>, INT_ZYZ: QuatEnum_EulerAnglesTypeValue<11>, EXT_XYZ: QuatEnum_EulerAnglesTypeValue<12>, EXT_XZY: QuatEnum_EulerAnglesTypeValue<13>, EXT_YXZ: QuatEnum_EulerAnglesTypeValue<14>, EXT_YZX: QuatEnum_EulerAnglesTypeValue<15>, EXT_ZXY: QuatEnum_EulerAnglesTypeValue<16>, EXT_ZYX: QuatEnum_EulerAnglesTypeValue<17>, EXT_XYX: QuatEnum_EulerAnglesTypeValue<18>, EXT_XZX: QuatEnum_EulerAnglesTypeValue<19>, EXT_YXY: QuatEnum_EulerAnglesTypeValue<20>, EXT_YZY: QuatEnum_EulerAnglesTypeValue<21>, EXT_ZXZ: QuatEnum_EulerAnglesTypeValue<22>, EXT_ZYZ: QuatEnum_EulerAnglesTypeValue<23>, EULER_ANGLES_MAX_VALUE: QuatEnum_EulerAnglesTypeValue<24>};
  RectanglesIntersectTypes: {INTERSECT_NONE: RectanglesIntersectTypesValue<0>, INTERSECT_PARTIAL: RectanglesIntersectTypesValue<1>, INTERSECT_FULL: RectanglesIntersectTypesValue<2>};
  ReduceTypes: {REDUCE_SUM: ReduceTypesValue<0>, REDUCE_AVG: ReduceTypesValue<1>, REDUCE_MAX: ReduceTypesValue<2>, REDUCE_MIN: ReduceTypesValue<3>, REDUCE_SUM2: ReduceTypesValue<4>, REDUCE_PROD: ReduceTypesValue<5>, REDUCE_L1: ReduceTypesValue<6>, REDUCE_L2: ReduceTypesValue<7>, REDUCE_LOG_SUM: ReduceTypesValue<8>, REDUCE_LOG_SUM_EXP: ReduceTypesValue<9>};
  RetrievalModes: {RETR_EXTERNAL: RetrievalModesValue<0>, RETR_LIST: RetrievalModesValue<1>, RETR_CCOMP: RetrievalModesValue<2>, RETR_TREE: RetrievalModesValue<3>, RETR_FLOODFILL: RetrievalModesValue<4>};
  RobotWorldHandEyeCalibrationMethod: {CALIB_ROBOT_WORLD_HAND_EYE_SHAH: RobotWorldHandEyeCalibrationMethodValue<0>, CALIB_ROBOT_WORLD_HAND_EYE_LI: RobotWorldHandEyeCalibrationMethodValue<1>};
  RotateFlags: {ROTATE_90_CLOCKWISE: RotateFlagsValue<0>, ROTATE_180: RotateFlagsValue<1>, ROTATE_90_COUNTERCLOCKWISE: RotateFlagsValue<2>};
  SVD_Flags: {MODIFY_A: SVD_FlagsValue<1>, NO_UV: SVD_FlagsValue<2>, FULL_UV: SVD_FlagsValue<4>};
  SacMethod: {SAC_METHOD_RANSAC: SacMethodValue<0>};
  SacModelType: {SAC_MODEL_PLANE: SacModelTypeValue<0>, SAC_MODEL_SPHERE: SacModelTypeValue<1>};
  SamplingMethod: {SAMPLING_UNIFORM: SamplingMethodValue<0>, SAMPLING_PROGRESSIVE_NAPSAC: SamplingMethodValue<1>, SAMPLING_NAPSAC: SamplingMethodValue<2>, SAMPLING_PROSAC: SamplingMethodValue<3>};
  ScoreMethod: {SCORE_METHOD_RANSAC: ScoreMethodValue<0>, SCORE_METHOD_MSAC: ScoreMethodValue<1>, SCORE_METHOD_MAGSAC: ScoreMethodValue<2>, SCORE_METHOD_LMEDS: ScoreMethodValue<3>};
  SeamlessCloneFlags: {NORMAL_CLONE: SeamlessCloneFlagsValue<1>, MIXED_CLONE: SeamlessCloneFlagsValue<2>, MONOCHROME_TRANSFER: SeamlessCloneFlagsValue<3>, NORMAL_CLONE_WIDE: SeamlessCloneFlagsValue<9>, MIXED_CLONE_WIDE: SeamlessCloneFlagsValue<10>, MONOCHROME_TRANSFER_WIDE: SeamlessCloneFlagsValue<11>};
  ShapeMatchModes: {CONTOURS_MATCH_I1: ShapeMatchModesValue<1>, CONTOURS_MATCH_I2: ShapeMatchModesValue<2>, CONTOURS_MATCH_I3: ShapeMatchModesValue<3>};
  SolveLPResult: {SOLVELP_LOST: SolveLPResultValue<-3>, SOLVELP_UNBOUNDED: SolveLPResultValue<-2>, SOLVELP_UNFEASIBLE: SolveLPResultValue<-1>, SOLVELP_SINGLE: SolveLPResultValue<0>, SOLVELP_MULTI: SolveLPResultValue<1>};
  SolvePnPMethod: {SOLVEPNP_ITERATIVE: SolvePnPMethodValue<0>, SOLVEPNP_EPNP: SolvePnPMethodValue<1>, SOLVEPNP_P3P: SolvePnPMethodValue<2>, SOLVEPNP_AP3P: SolvePnPMethodValue<3>, SOLVEPNP_IPPE: SolvePnPMethodValue<4>, SOLVEPNP_IPPE_SQUARE: SolvePnPMethodValue<5>, SOLVEPNP_SQPNP: SolvePnPMethodValue<6>, SOLVEPNP_MAX_COUNT: SolvePnPMethodValue<7>};
  SortFlags: {SORT_EVERY_ROW: SortFlagsValue<0>, SORT_EVERY_COLUMN: SortFlagsValue<1>, SORT_ASCENDING: SortFlagsValue<0>, SORT_DESCENDING: SortFlagsValue<16>};
  SpecialFilter: {FILTER_SCHARR: SpecialFilterValue<-1>};
  TemplateMatchModes: {TM_SQDIFF: TemplateMatchModesValue<0>, TM_SQDIFF_NORMED: TemplateMatchModesValue<1>, TM_CCORR: TemplateMatchModesValue<2>, TM_CCORR_NORMED: TemplateMatchModesValue<3>, TM_CCOEFF: TemplateMatchModesValue<4>, TM_CCOEFF_NORMED: TemplateMatchModesValue<5>};
  TermCriteria_Type: {COUNT: TermCriteria_TypeValue<1>, MAX_ITER: TermCriteria_TypeValue<1>, EPS: TermCriteria_TypeValue<2>};
  ThresholdTypes: {THRESH_BINARY: ThresholdTypesValue<0>, THRESH_BINARY_INV: ThresholdTypesValue<1>, THRESH_TRUNC: ThresholdTypesValue<2>, THRESH_TOZERO: ThresholdTypesValue<3>, THRESH_TOZERO_INV: ThresholdTypesValue<4>, THRESH_MASK: ThresholdTypesValue<7>, THRESH_OTSU: ThresholdTypesValue<8>, THRESH_TRIANGLE: ThresholdTypesValue<16>, THRESH_DRYRUN: ThresholdTypesValue<128>};
  UMatData_MemoryFlag: {COPY_ON_MAP: UMatData_MemoryFlagValue<1>, HOST_COPY_OBSOLETE: UMatData_MemoryFlagValue<2>, DEVICE_COPY_OBSOLETE: UMatData_MemoryFlagValue<4>, TEMP_UMAT: UMatData_MemoryFlagValue<8>, TEMP_COPIED_UMAT: UMatData_MemoryFlagValue<24>, USER_ALLOCATED: UMatData_MemoryFlagValue<32>, DEVICE_MEM_MAPPED: UMatData_MemoryFlagValue<64>, ASYNC_CLEANUP: UMatData_MemoryFlagValue<128>};
  UMatUsageFlags: {USAGE_DEFAULT: UMatUsageFlagsValue<0>, USAGE_ALLOCATE_HOST_MEMORY: UMatUsageFlagsValue<1>, USAGE_ALLOCATE_DEVICE_MEMORY: UMatUsageFlagsValue<2>, USAGE_ALLOCATE_SHARED_MEMORY: UMatUsageFlagsValue<4>, __UMAT_USAGE_FLAGS_32BIT: UMatUsageFlagsValue<2147483647>};
  UndistortTypes: {PROJ_SPHERICAL_ORTHO: UndistortTypesValue<0>, PROJ_SPHERICAL_EQRECT: UndistortTypesValue<1>};
  VariableType: {LINEAR: VariableTypeValue<0>, SO3: VariableTypeValue<1>, SE3: VariableTypeValue<2>};
  WarpPolarMode: {WARP_POLAR_LINEAR: WarpPolarModeValue<0>, WARP_POLAR_LOG: WarpPolarModeValue<256>};
  _InputArray_KindFlag: {KIND_SHIFT: _InputArray_KindFlagValue<16>, FIXED_TYPE: _InputArray_KindFlagValue<-2147483648>, FIXED_SIZE: _InputArray_KindFlagValue<1073741824>, KIND_MASK: _InputArray_KindFlagValue<2031616>, NONE: _InputArray_KindFlagValue<0>, MAT: _InputArray_KindFlagValue<65536>, MATX: _InputArray_KindFlagValue<131072>, STD_VECTOR: _InputArray_KindFlagValue<196608>, STD_VECTOR_VECTOR: _InputArray_KindFlagValue<262144>, STD_VECTOR_MAT: _InputArray_KindFlagValue<327680>, OPENGL_BUFFER: _InputArray_KindFlagValue<458752>, CUDA_HOST_MEM: _InputArray_KindFlagValue<524288>, CUDA_GPU_MAT: _InputArray_KindFlagValue<589824>, UMAT: _InputArray_KindFlagValue<655360>, STD_VECTOR_UMAT: _InputArray_KindFlagValue<720896>, STD_BOOL_VECTOR: _InputArray_KindFlagValue<786432>, STD_VECTOR_CUDA_GPU_MAT: _InputArray_KindFlagValue<851968>, STD_ARRAY_MAT: _InputArray_KindFlagValue<983040>, CUDA_GPU_MATND: _InputArray_KindFlagValue<1048576>, STD_VECTOR_CUDA_GPU_MAT_ND: _InputArray_KindFlagValue<1114112>};
  _OutputArray_DepthMask: {DEPTH_MASK_8U: _OutputArray_DepthMaskValue<1>, DEPTH_MASK_8S: _OutputArray_DepthMaskValue<2>, DEPTH_MASK_16U: _OutputArray_DepthMaskValue<4>, DEPTH_MASK_16S: _OutputArray_DepthMaskValue<8>, DEPTH_MASK_32S: _OutputArray_DepthMaskValue<16>, DEPTH_MASK_32F: _OutputArray_DepthMaskValue<32>, DEPTH_MASK_64F: _OutputArray_DepthMaskValue<64>, DEPTH_MASK_16F: _OutputArray_DepthMaskValue<128>, DEPTH_MASK_16BF: _OutputArray_DepthMaskValue<256>, DEPTH_MASK_BOOL: _OutputArray_DepthMaskValue<512>, DEPTH_MASK_64U: _OutputArray_DepthMaskValue<1024>, DEPTH_MASK_64S: _OutputArray_DepthMaskValue<2048>, DEPTH_MASK_32U: _OutputArray_DepthMaskValue<4096>, DEPTH_MASK_ALL: _OutputArray_DepthMaskValue<32767>, DEPTH_MASK_ALL_BUT_8S: _OutputArray_DepthMaskValue<32765>, DEPTH_MASK_ALL_16F: _OutputArray_DepthMaskValue<32767>, DEPTH_MASK_FLT: _OutputArray_DepthMaskValue<96>};
  exceptionFromPtr(_0: bigint): Exception;
  Error_Code: {StsOk: Error_CodeValue<0>, StsBackTrace: Error_CodeValue<-1>, StsError: Error_CodeValue<-2>, StsInternal: Error_CodeValue<-3>, StsNoMem: Error_CodeValue<-4>, StsBadArg: Error_CodeValue<-5>, StsBadFunc: Error_CodeValue<-6>, StsNoConv: Error_CodeValue<-7>, StsAutoTrace: Error_CodeValue<-8>, HeaderIsNull: Error_CodeValue<-9>, BadImageSize: Error_CodeValue<-10>, BadOffset: Error_CodeValue<-11>, BadDataPtr: Error_CodeValue<-12>, BadStep: Error_CodeValue<-13>, BadModelOrChSeq: Error_CodeValue<-14>, BadNumChannels: Error_CodeValue<-15>, BadNumChannel1U: Error_CodeValue<-16>, BadDepth: Error_CodeValue<-17>, BadAlphaChannel: Error_CodeValue<-18>, BadOrder: Error_CodeValue<-19>, BadOrigin: Error_CodeValue<-20>, BadAlign: Error_CodeValue<-21>, BadCallBack: Error_CodeValue<-22>, BadTileSize: Error_CodeValue<-23>, BadCOI: Error_CodeValue<-24>, BadROISize: Error_CodeValue<-25>, MaskIsTiled: Error_CodeValue<-26>, StsNullPtr: Error_CodeValue<-27>, StsVecLengthErr: Error_CodeValue<-28>, StsFilterStructContentErr: Error_CodeValue<-29>, StsKernelStructContentErr: Error_CodeValue<-30>, StsFilterOffsetErr: Error_CodeValue<-31>, StsBadSize: Error_CodeValue<-201>, StsDivByZero: Error_CodeValue<-202>, StsInplaceNotSupported: Error_CodeValue<-203>, StsObjectNotFound: Error_CodeValue<-204>, StsUnmatchedFormats: Error_CodeValue<-205>, StsBadFlag: Error_CodeValue<-206>, StsBadPoint: Error_CodeValue<-207>, StsBadMask: Error_CodeValue<-208>, StsUnmatchedSizes: Error_CodeValue<-209>, StsUnsupportedFormat: Error_CodeValue<-210>, StsOutOfRange: Error_CodeValue<-211>, StsParseError: Error_CodeValue<-212>, StsNotImplemented: Error_CodeValue<-213>, StsBadMemBlock: Error_CodeValue<-214>, StsAssert: Error_CodeValue<-215>, GpuNotSupported: Error_CodeValue<-216>, GpuApiCallError: Error_CodeValue<-217>, OpenGlNotSupported: Error_CodeValue<-218>, OpenGlApiCallError: Error_CodeValue<-219>, OpenCLApiCallError: Error_CodeValue<-220>, OpenCLDoubleNotSupported: Error_CodeValue<-221>, OpenCLInitError: Error_CodeValue<-222>, OpenCLNoAMDBlasFft: Error_CodeValue<-223>};
  aruco_CornerRefineMethod: {CORNER_REFINE_NONE: aruco_CornerRefineMethodValue<0>, CORNER_REFINE_SUBPIX: aruco_CornerRefineMethodValue<1>, CORNER_REFINE_CONTOUR: aruco_CornerRefineMethodValue<2>, CORNER_REFINE_APRILTAG: aruco_CornerRefineMethodValue<3>};
  aruco_PredefinedDictionaryType: {DICT_4X4_50: aruco_PredefinedDictionaryTypeValue<0>, DICT_4X4_100: aruco_PredefinedDictionaryTypeValue<1>, DICT_4X4_250: aruco_PredefinedDictionaryTypeValue<2>, DICT_4X4_1000: aruco_PredefinedDictionaryTypeValue<3>, DICT_5X5_50: aruco_PredefinedDictionaryTypeValue<4>, DICT_5X5_100: aruco_PredefinedDictionaryTypeValue<5>, DICT_5X5_250: aruco_PredefinedDictionaryTypeValue<6>, DICT_5X5_1000: aruco_PredefinedDictionaryTypeValue<7>, DICT_6X6_50: aruco_PredefinedDictionaryTypeValue<8>, DICT_6X6_100: aruco_PredefinedDictionaryTypeValue<9>, DICT_6X6_250: aruco_PredefinedDictionaryTypeValue<10>, DICT_6X6_1000: aruco_PredefinedDictionaryTypeValue<11>, DICT_7X7_50: aruco_PredefinedDictionaryTypeValue<12>, DICT_7X7_100: aruco_PredefinedDictionaryTypeValue<13>, DICT_7X7_250: aruco_PredefinedDictionaryTypeValue<14>, DICT_7X7_1000: aruco_PredefinedDictionaryTypeValue<15>, DICT_ARUCO_ORIGINAL: aruco_PredefinedDictionaryTypeValue<16>, DICT_APRILTAG_16h5: aruco_PredefinedDictionaryTypeValue<17>, DICT_APRILTAG_25h9: aruco_PredefinedDictionaryTypeValue<18>, DICT_APRILTAG_36h10: aruco_PredefinedDictionaryTypeValue<19>, DICT_APRILTAG_36h11: aruco_PredefinedDictionaryTypeValue<20>, DICT_ARUCO_MIP_36h12: aruco_PredefinedDictionaryTypeValue<21>};
  ccm_CcmType: {CCM_LINEAR: ccm_CcmTypeValue<0>, CCM_AFFINE: ccm_CcmTypeValue<1>};
  ccm_ColorCheckerType: {COLORCHECKER_MACBETH: ccm_ColorCheckerTypeValue<0>, COLORCHECKER_VINYL: ccm_ColorCheckerTypeValue<1>, COLORCHECKER_DIGITAL_SG: ccm_ColorCheckerTypeValue<2>};
  ccm_ColorSpace: {COLOR_SPACE_SRGB: ccm_ColorSpaceValue<0>, COLOR_SPACE_SRGBL: ccm_ColorSpaceValue<1>, COLOR_SPACE_ADOBE_RGB: ccm_ColorSpaceValue<2>, COLOR_SPACE_ADOBE_RGBL: ccm_ColorSpaceValue<3>, COLOR_SPACE_WIDE_GAMUT_RGB: ccm_ColorSpaceValue<4>, COLOR_SPACE_WIDE_GAMUT_RGBL: ccm_ColorSpaceValue<5>, COLOR_SPACE_PRO_PHOTO_RGB: ccm_ColorSpaceValue<6>, COLOR_SPACE_PRO_PHOTO_RGBL: ccm_ColorSpaceValue<7>, COLOR_SPACE_DCI_P3_RGB: ccm_ColorSpaceValue<8>, COLOR_SPACE_DCI_P3_RGBL: ccm_ColorSpaceValue<9>, COLOR_SPACE_APPLE_RGB: ccm_ColorSpaceValue<10>, COLOR_SPACE_APPLE_RGBL: ccm_ColorSpaceValue<11>, COLOR_SPACE_REC_709_RGB: ccm_ColorSpaceValue<12>, COLOR_SPACE_REC_709_RGBL: ccm_ColorSpaceValue<13>, COLOR_SPACE_REC_2020_RGB: ccm_ColorSpaceValue<14>, COLOR_SPACE_REC_2020_RGBL: ccm_ColorSpaceValue<15>, COLOR_SPACE_XYZ_D65_2: ccm_ColorSpaceValue<16>, COLOR_SPACE_XYZ_D50_2: ccm_ColorSpaceValue<17>, COLOR_SPACE_XYZ_D65_10: ccm_ColorSpaceValue<18>, COLOR_SPACE_XYZ_D50_10: ccm_ColorSpaceValue<19>, COLOR_SPACE_XYZ_A_2: ccm_ColorSpaceValue<20>, COLOR_SPACE_XYZ_A_10: ccm_ColorSpaceValue<21>, COLOR_SPACE_XYZ_D55_2: ccm_ColorSpaceValue<22>, COLOR_SPACE_XYZ_D55_10: ccm_ColorSpaceValue<23>, COLOR_SPACE_XYZ_D75_2: ccm_ColorSpaceValue<24>, COLOR_SPACE_XYZ_D75_10: ccm_ColorSpaceValue<25>, COLOR_SPACE_XYZ_E_2: ccm_ColorSpaceValue<26>, COLOR_SPACE_XYZ_E_10: ccm_ColorSpaceValue<27>, COLOR_SPACE_LAB_D65_2: ccm_ColorSpaceValue<28>, COLOR_SPACE_LAB_D50_2: ccm_ColorSpaceValue<29>, COLOR_SPACE_LAB_D65_10: ccm_ColorSpaceValue<30>, COLOR_SPACE_LAB_D50_10: ccm_ColorSpaceValue<31>, COLOR_SPACE_LAB_A_2: ccm_ColorSpaceValue<32>, COLOR_SPACE_LAB_A_10: ccm_ColorSpaceValue<33>, COLOR_SPACE_LAB_D55_2: ccm_ColorSpaceValue<34>, COLOR_SPACE_LAB_D55_10: ccm_ColorSpaceValue<35>, COLOR_SPACE_LAB_D75_2: ccm_ColorSpaceValue<36>, COLOR_SPACE_LAB_D75_10: ccm_ColorSpaceValue<37>, COLOR_SPACE_LAB_E_2: ccm_ColorSpaceValue<38>, COLOR_SPACE_LAB_E_10: ccm_ColorSpaceValue<39>};
  ccm_DistanceType: {DISTANCE_CIE76: ccm_DistanceTypeValue<0>, DISTANCE_CIE94_GRAPHIC_ARTS: ccm_DistanceTypeValue<1>, DISTANCE_CIE94_TEXTILES: ccm_DistanceTypeValue<2>, DISTANCE_CIE2000: ccm_DistanceTypeValue<3>, DISTANCE_CMC_1TO1: ccm_DistanceTypeValue<4>, DISTANCE_CMC_2TO1: ccm_DistanceTypeValue<5>, DISTANCE_RGB: ccm_DistanceTypeValue<6>, DISTANCE_RGBL: ccm_DistanceTypeValue<7>};
  ccm_InitialMethodType: {INITIAL_METHOD_WHITE_BALANCE: ccm_InitialMethodTypeValue<0>, INITIAL_METHOD_LEAST_SQUARE: ccm_InitialMethodTypeValue<1>};
  ccm_LinearizationType: {LINEARIZATION_IDENTITY: ccm_LinearizationTypeValue<0>, LINEARIZATION_GAMMA: ccm_LinearizationTypeValue<1>, LINEARIZATION_COLORPOLYFIT: ccm_LinearizationTypeValue<2>, LINEARIZATION_COLORLOGPOLYFIT: ccm_LinearizationTypeValue<3>, LINEARIZATION_GRAYPOLYFIT: ccm_LinearizationTypeValue<4>, LINEARIZATION_GRAYLOGPOLYFIT: ccm_LinearizationTypeValue<5>};
  detail_TestOp: {TEST_CUSTOM: detail_TestOpValue<0>, TEST_EQ: detail_TestOpValue<1>, TEST_NE: detail_TestOpValue<2>, TEST_LE: detail_TestOpValue<3>, TEST_LT: detail_TestOpValue<4>, TEST_GE: detail_TestOpValue<5>, TEST_GT: detail_TestOpValue<6>};
  detail_TrackerSamplerCSC_MODE: {MODE_INIT_POS: detail_TrackerSamplerCSC_MODEValue<1>, MODE_INIT_NEG: detail_TrackerSamplerCSC_MODEValue<2>, MODE_TRACK_POS: detail_TrackerSamplerCSC_MODEValue<3>, MODE_TRACK_NEG: detail_TrackerSamplerCSC_MODEValue<4>, MODE_DETECT: detail_TrackerSamplerCSC_MODEValue<5>};
  dnn_ActivationType: {ACTIV_NONE: dnn_ActivationTypeValue<0>, ACTIV_MISH: dnn_ActivationTypeValue<1>, ACTIV_SWISH: dnn_ActivationTypeValue<2>, ACTIV_SIGMOID: dnn_ActivationTypeValue<3>, ACTIV_TANH: dnn_ActivationTypeValue<4>, ACTIV_ELU: dnn_ActivationTypeValue<5>, ACTIV_HARDSWISH: dnn_ActivationTypeValue<6>, ACTIV_HARDSIGMOID: dnn_ActivationTypeValue<7>, ACTIV_GELU: dnn_ActivationTypeValue<8>, ACTIV_GELU_APPROX: dnn_ActivationTypeValue<9>, ACTIV_RELU: dnn_ActivationTypeValue<10>, ACTIV_CLIP: dnn_ActivationTypeValue<11>, ACTIV_LOG: dnn_ActivationTypeValue<12>, ACTIV_ERF: dnn_ActivationTypeValue<13>, ACTIV_EXP: dnn_ActivationTypeValue<14>, ACTIV_SIN: dnn_ActivationTypeValue<15>, ACTIV_COS: dnn_ActivationTypeValue<16>, ACTIV_SINH: dnn_ActivationTypeValue<17>, ACTIV_COSH: dnn_ActivationTypeValue<18>, ACTIV_TAN: dnn_ActivationTypeValue<19>, ACTIV_SOFTPLUS: dnn_ActivationTypeValue<20>, ACTIV_BNLL: dnn_ActivationTypeValue<21>, ACTIV_ASINH: dnn_ActivationTypeValue<22>, ACTIV_ACOSH: dnn_ActivationTypeValue<23>, ACTIV_ATANH: dnn_ActivationTypeValue<24>};
  dnn_ArgKind: {DNN_ARG_EMPTY: dnn_ArgKindValue<0>, DNN_ARG_CONST: dnn_ArgKindValue<1>, DNN_ARG_INPUT: dnn_ArgKindValue<2>, DNN_ARG_OUTPUT: dnn_ArgKindValue<3>, DNN_ARG_TEMP: dnn_ArgKindValue<4>, DNN_ARG_PATTERN: dnn_ArgKindValue<5>};
  dnn_AutoPadding: {AUTO_PAD_NONE: dnn_AutoPaddingValue<0>, AUTO_PAD_SAME_UPPER: dnn_AutoPaddingValue<1>, AUTO_PAD_SAME_LOWER: dnn_AutoPaddingValue<2>, AUTO_PAD_VALID: dnn_AutoPaddingValue<3>};
  dnn_Backend: {DNN_BACKEND_DEFAULT: dnn_BackendValue<0>, DNN_BACKEND_INFERENCE_ENGINE: dnn_BackendValue<2>, DNN_BACKEND_OPENCV: dnn_BackendValue<3>, DNN_BACKEND_VKCOM: dnn_BackendValue<4>, DNN_BACKEND_CUDA: dnn_BackendValue<5>, DNN_BACKEND_WEBNN: dnn_BackendValue<6>, DNN_BACKEND_TIMVX: dnn_BackendValue<7>, DNN_BACKEND_CANN: dnn_BackendValue<8>};
  dnn_EngineType: {ENGINE_AUTO: dnn_EngineTypeValue<0>, ENGINE_OPENCV: dnn_EngineTypeValue<1>, ENGINE_ORT: dnn_EngineTypeValue<2>};
  dnn_ImagePaddingMode: {DNN_PMODE_NULL: dnn_ImagePaddingModeValue<0>, DNN_PMODE_CROP_CENTER: dnn_ImagePaddingModeValue<1>, DNN_PMODE_LETTERBOX: dnn_ImagePaddingModeValue<2>};
  dnn_LossReduction: {LOSS_REDUCTION_NONE: dnn_LossReductionValue<0>, LOSS_REDUCTION_MEAN: dnn_LossReductionValue<1>, LOSS_REDUCTION_SUM: dnn_LossReductionValue<2>};
  dnn_ModelFormat: {DNN_MODEL_GENERIC: dnn_ModelFormatValue<0>, DNN_MODEL_ONNX: dnn_ModelFormatValue<1>, DNN_MODEL_TFLITE: dnn_ModelFormatValue<2>};
  dnn_NaryEltwiseLayer_OPERATION: {AND: dnn_NaryEltwiseLayer_OPERATIONValue<0>, EQUAL: dnn_NaryEltwiseLayer_OPERATIONValue<1>, GREATER: dnn_NaryEltwiseLayer_OPERATIONValue<2>, GREATER_EQUAL: dnn_NaryEltwiseLayer_OPERATIONValue<3>, LESS: dnn_NaryEltwiseLayer_OPERATIONValue<4>, LESS_EQUAL: dnn_NaryEltwiseLayer_OPERATIONValue<5>, OR: dnn_NaryEltwiseLayer_OPERATIONValue<6>, POW: dnn_NaryEltwiseLayer_OPERATIONValue<7>, XOR: dnn_NaryEltwiseLayer_OPERATIONValue<8>, BITSHIFT: dnn_NaryEltwiseLayer_OPERATIONValue<9>, MAX: dnn_NaryEltwiseLayer_OPERATIONValue<10>, MEAN: dnn_NaryEltwiseLayer_OPERATIONValue<11>, MIN: dnn_NaryEltwiseLayer_OPERATIONValue<12>, MOD: dnn_NaryEltwiseLayer_OPERATIONValue<13>, FMOD: dnn_NaryEltwiseLayer_OPERATIONValue<14>, PROD: dnn_NaryEltwiseLayer_OPERATIONValue<15>, SUB: dnn_NaryEltwiseLayer_OPERATIONValue<16>, SUM: dnn_NaryEltwiseLayer_OPERATIONValue<17>, ADD: dnn_NaryEltwiseLayer_OPERATIONValue<18>, DIV: dnn_NaryEltwiseLayer_OPERATIONValue<19>, WHERE: dnn_NaryEltwiseLayer_OPERATIONValue<20>, BITWISE_AND: dnn_NaryEltwiseLayer_OPERATIONValue<21>, BITWISE_OR: dnn_NaryEltwiseLayer_OPERATIONValue<22>, BITWISE_XOR: dnn_NaryEltwiseLayer_OPERATIONValue<23>, NOT_EQUAL: dnn_NaryEltwiseLayer_OPERATIONValue<24>, PRELU: dnn_NaryEltwiseLayer_OPERATIONValue<25>};
  dnn_ProfilingMode: {DNN_PROFILE_NONE: dnn_ProfilingModeValue<0>, DNN_PROFILE_SUMMARY: dnn_ProfilingModeValue<1>, DNN_PROFILE_DETAILED: dnn_ProfilingModeValue<2>};
  dnn_Reduce2Layer_ReduceType: {MAX: dnn_Reduce2Layer_ReduceTypeValue<0>, MIN: dnn_Reduce2Layer_ReduceTypeValue<1>, MEAN: dnn_Reduce2Layer_ReduceTypeValue<2>, SUM: dnn_Reduce2Layer_ReduceTypeValue<3>, L1: dnn_Reduce2Layer_ReduceTypeValue<4>, L2: dnn_Reduce2Layer_ReduceTypeValue<5>, PROD: dnn_Reduce2Layer_ReduceTypeValue<6>, SUM_SQUARE: dnn_Reduce2Layer_ReduceTypeValue<7>, LOG_SUM: dnn_Reduce2Layer_ReduceTypeValue<8>, LOG_SUM_EXP: dnn_Reduce2Layer_ReduceTypeValue<9>};
  dnn_SoftNMSMethod: {SOFTNMS_LINEAR: dnn_SoftNMSMethodValue<1>, SOFTNMS_GAUSSIAN: dnn_SoftNMSMethodValue<2>};
  dnn_Target: {DNN_TARGET_CPU: dnn_TargetValue<0>, DNN_TARGET_OPENCL: dnn_TargetValue<1>, DNN_TARGET_OPENCL_FP16: dnn_TargetValue<2>, DNN_TARGET_MYRIAD: dnn_TargetValue<3>, DNN_TARGET_VULKAN: dnn_TargetValue<4>, DNN_TARGET_FPGA: dnn_TargetValue<5>, DNN_TARGET_CUDA: dnn_TargetValue<6>, DNN_TARGET_CUDA_FP16: dnn_TargetValue<7>, DNN_TARGET_HDDL: dnn_TargetValue<8>, DNN_TARGET_NPU: dnn_TargetValue<9>, DNN_TARGET_CPU_FP16: dnn_TargetValue<10>};
  dnn_TracingMode: {DNN_TRACE_NONE: dnn_TracingModeValue<0>, DNN_TRACE_ALL: dnn_TracingModeValue<1>, DNN_TRACE_OP: dnn_TracingModeValue<2>};
  mcc_ColorChart: {MCC24: mcc_ColorChartValue<0>, SG140: mcc_ColorChartValue<1>, VINYL18: mcc_ColorChartValue<2>};
  utils_logging_LogLevel: {LOG_LEVEL_SILENT: utils_logging_LogLevelValue<0>, LOG_LEVEL_FATAL: utils_logging_LogLevelValue<1>, LOG_LEVEL_ERROR: utils_logging_LogLevelValue<2>, LOG_LEVEL_WARNING: utils_logging_LogLevelValue<3>, LOG_LEVEL_INFO: utils_logging_LogLevelValue<4>, LOG_LEVEL_DEBUG: utils_logging_LogLevelValue<5>, LOG_LEVEL_VERBOSE: utils_logging_LogLevelValue<6>, ENUM_LOG_LEVEL_FORCE_INT: utils_logging_LogLevelValue<2147483647>};
  ACCESS_FAST: number;
  ACCESS_MASK: number;
  ACCESS_READ: number;
  ACCESS_RW: number;
  ACCESS_WRITE: number;
  ADAPTIVE_THRESH_GAUSSIAN_C: number;
  ADAPTIVE_THRESH_MEAN_C: number;
  ALGO_HINT_ACCURATE: number;
  ALGO_HINT_APPROX: number;
  ALGO_HINT_DEFAULT: number;
  ALPHA_COMPOSITE_ATOP: number;
  ALPHA_COMPOSITE_CLEAR: number;
  ALPHA_COMPOSITE_DEST: number;
  ALPHA_COMPOSITE_DEST_ATOP: number;
  ALPHA_COMPOSITE_DEST_IN: number;
  ALPHA_COMPOSITE_DEST_OUT: number;
  ALPHA_COMPOSITE_DEST_OVER: number;
  ALPHA_COMPOSITE_IN: number;
  ALPHA_COMPOSITE_OUT: number;
  ALPHA_COMPOSITE_OVER: number;
  ALPHA_COMPOSITE_PLUS: number;
  ALPHA_COMPOSITE_SOURCE: number;
  ALPHA_COMPOSITE_XOR: number;
  ANNIndex_DIST_ANGULAR: number;
  ANNIndex_DIST_DOTPRODUCT: number;
  ANNIndex_DIST_EUCLIDEAN: number;
  ANNIndex_DIST_HAMMING: number;
  ANNIndex_DIST_MANHATTAN: number;
  BORDER_CONSTANT: number;
  BORDER_DEFAULT: number;
  BORDER_ISOLATED: number;
  BORDER_REFLECT: number;
  BORDER_REFLECT101: number;
  BORDER_REFLECT_101: number;
  BORDER_REPLICATE: number;
  BORDER_TRANSPARENT: number;
  BORDER_WRAP: number;
  CALIB_CB_ACCURACY: number;
  CALIB_CB_ADAPTIVE_THRESH: number;
  CALIB_CB_ASYMMETRIC_GRID: number;
  CALIB_CB_CLUSTERING: number;
  CALIB_CB_EXHAUSTIVE: number;
  CALIB_CB_FAST_CHECK: number;
  CALIB_CB_FILTER_QUADS: number;
  CALIB_CB_LARGER: number;
  CALIB_CB_MARKER: number;
  CALIB_CB_NORMALIZE_IMAGE: number;
  CALIB_CB_PLAIN: number;
  CALIB_CB_SYMMETRIC_GRID: number;
  CALIB_CHECK_COND: number;
  CALIB_DISABLE_SCHUR_COMPLEMENT: number;
  CALIB_FIX_ASPECT_RATIO: number;
  CALIB_FIX_FOCAL_LENGTH: number;
  CALIB_FIX_INTRINSIC: number;
  CALIB_FIX_K1: number;
  CALIB_FIX_K2: number;
  CALIB_FIX_K3: number;
  CALIB_FIX_K4: number;
  CALIB_FIX_K5: number;
  CALIB_FIX_K6: number;
  CALIB_FIX_PRINCIPAL_POINT: number;
  CALIB_FIX_S1_S2_S3_S4: number;
  CALIB_FIX_SKEW: number;
  CALIB_FIX_TANGENT_DIST: number;
  CALIB_FIX_TAUX_TAUY: number;
  CALIB_HAND_EYE_ANDREFF: number;
  CALIB_HAND_EYE_DANIILIDIS: number;
  CALIB_HAND_EYE_HORAUD: number;
  CALIB_HAND_EYE_PARK: number;
  CALIB_HAND_EYE_TSAI: number;
  CALIB_MODEL_FISHEYE: number;
  CALIB_MODEL_PINHOLE: number;
  CALIB_RATIONAL_MODEL: number;
  CALIB_RECOMPUTE_EXTRINSIC: number;
  CALIB_ROBOT_WORLD_HAND_EYE_LI: number;
  CALIB_ROBOT_WORLD_HAND_EYE_SHAH: number;
  CALIB_SAME_FOCAL_LENGTH: number;
  CALIB_STEREO_REGISTRATION: number;
  CALIB_THIN_PRISM_MODEL: number;
  CALIB_TILTED_MODEL: number;
  CALIB_USE_EXTRINSIC_GUESS: number;
  CALIB_USE_INTRINSIC_GUESS: number;
  CALIB_USE_LU: number;
  CALIB_USE_QR: number;
  CALIB_ZERO_DISPARITY: number;
  CALIB_ZERO_TANGENT_DIST: number;
  CCL_BBDT: number;
  CCL_BOLELLI: number;
  CCL_DEFAULT: number;
  CCL_GRANA: number;
  CCL_SAUF: number;
  CCL_SPAGHETTI: number;
  CCL_WU: number;
  CC_STAT_AREA: number;
  CC_STAT_HEIGHT: number;
  CC_STAT_LEFT: number;
  CC_STAT_MAX: number;
  CC_STAT_TOP: number;
  CC_STAT_WIDTH: number;
  CHAIN_APPROX_NONE: number;
  CHAIN_APPROX_SIMPLE: number;
  CHAIN_APPROX_TC89_KCOS: number;
  CHAIN_APPROX_TC89_L1: number;
  CHAIN_CODE: number;
  CMP_EQ: number;
  CMP_GE: number;
  CMP_GT: number;
  CMP_LE: number;
  CMP_LT: number;
  CMP_NE: number;
  COLORMAP_AUTUMN: number;
  COLORMAP_BONE: number;
  COLORMAP_CIVIDIS: number;
  COLORMAP_COOL: number;
  COLORMAP_DEEPGREEN: number;
  COLORMAP_HOT: number;
  COLORMAP_HSV: number;
  COLORMAP_INFERNO: number;
  COLORMAP_JET: number;
  COLORMAP_MAGMA: number;
  COLORMAP_OCEAN: number;
  COLORMAP_PARULA: number;
  COLORMAP_PINK: number;
  COLORMAP_PLASMA: number;
  COLORMAP_RAINBOW: number;
  COLORMAP_SPRING: number;
  COLORMAP_SUMMER: number;
  COLORMAP_TURBO: number;
  COLORMAP_TWILIGHT: number;
  COLORMAP_TWILIGHT_SHIFTED: number;
  COLORMAP_VIRIDIS: number;
  COLORMAP_WINTER: number;
  COLOR_BGR2BGR555: number;
  COLOR_BGR2BGR565: number;
  COLOR_BGR2BGRA: number;
  COLOR_BGR2GRAY: number;
  COLOR_BGR2HLS: number;
  COLOR_BGR2HLS_FULL: number;
  COLOR_BGR2HSV: number;
  COLOR_BGR2HSV_FULL: number;
  COLOR_BGR2Lab: number;
  COLOR_BGR2Luv: number;
  COLOR_BGR2Oklab: number;
  COLOR_BGR2RGB: number;
  COLOR_BGR2RGBA: number;
  COLOR_BGR2XYZ: number;
  COLOR_BGR2YCrCb: number;
  COLOR_BGR2YUV: number;
  COLOR_BGR2YUV_I420: number;
  COLOR_BGR2YUV_IYUV: number;
  COLOR_BGR2YUV_UYNV: number;
  COLOR_BGR2YUV_UYVY: number;
  COLOR_BGR2YUV_Y422: number;
  COLOR_BGR2YUV_YUNV: number;
  COLOR_BGR2YUV_YUY2: number;
  COLOR_BGR2YUV_YUYV: number;
  COLOR_BGR2YUV_YV12: number;
  COLOR_BGR2YUV_YVYU: number;
  COLOR_BGR5552BGR: number;
  COLOR_BGR5552BGRA: number;
  COLOR_BGR5552GRAY: number;
  COLOR_BGR5552RGB: number;
  COLOR_BGR5552RGBA: number;
  COLOR_BGR5652BGR: number;
  COLOR_BGR5652BGRA: number;
  COLOR_BGR5652GRAY: number;
  COLOR_BGR5652RGB: number;
  COLOR_BGR5652RGBA: number;
  COLOR_BGRA2BGR: number;
  COLOR_BGRA2BGR555: number;
  COLOR_BGRA2BGR565: number;
  COLOR_BGRA2GRAY: number;
  COLOR_BGRA2RGB: number;
  COLOR_BGRA2RGBA: number;
  COLOR_BGRA2YUV_I420: number;
  COLOR_BGRA2YUV_IYUV: number;
  COLOR_BGRA2YUV_UYNV: number;
  COLOR_BGRA2YUV_UYVY: number;
  COLOR_BGRA2YUV_Y422: number;
  COLOR_BGRA2YUV_YUNV: number;
  COLOR_BGRA2YUV_YUY2: number;
  COLOR_BGRA2YUV_YUYV: number;
  COLOR_BGRA2YUV_YV12: number;
  COLOR_BGRA2YUV_YVYU: number;
  COLOR_BayerBG2BGR: number;
  COLOR_BayerBG2BGRA: number;
  COLOR_BayerBG2BGR_EA: number;
  COLOR_BayerBG2BGR_VNG: number;
  COLOR_BayerBG2GRAY: number;
  COLOR_BayerBG2RGB: number;
  COLOR_BayerBG2RGBA: number;
  COLOR_BayerBG2RGB_EA: number;
  COLOR_BayerBG2RGB_VNG: number;
  COLOR_BayerBGGR2BGR: number;
  COLOR_BayerBGGR2BGRA: number;
  COLOR_BayerBGGR2BGR_EA: number;
  COLOR_BayerBGGR2BGR_VNG: number;
  COLOR_BayerBGGR2GRAY: number;
  COLOR_BayerBGGR2RGB: number;
  COLOR_BayerBGGR2RGBA: number;
  COLOR_BayerBGGR2RGB_EA: number;
  COLOR_BayerBGGR2RGB_VNG: number;
  COLOR_BayerGB2BGR: number;
  COLOR_BayerGB2BGRA: number;
  COLOR_BayerGB2BGR_EA: number;
  COLOR_BayerGB2BGR_VNG: number;
  COLOR_BayerGB2GRAY: number;
  COLOR_BayerGB2RGB: number;
  COLOR_BayerGB2RGBA: number;
  COLOR_BayerGB2RGB_EA: number;
  COLOR_BayerGB2RGB_VNG: number;
  COLOR_BayerGBRG2BGR: number;
  COLOR_BayerGBRG2BGRA: number;
  COLOR_BayerGBRG2BGR_EA: number;
  COLOR_BayerGBRG2BGR_VNG: number;
  COLOR_BayerGBRG2GRAY: number;
  COLOR_BayerGBRG2RGB: number;
  COLOR_BayerGBRG2RGBA: number;
  COLOR_BayerGBRG2RGB_EA: number;
  COLOR_BayerGBRG2RGB_VNG: number;
  COLOR_BayerGR2BGR: number;
  COLOR_BayerGR2BGRA: number;
  COLOR_BayerGR2BGR_EA: number;
  COLOR_BayerGR2BGR_VNG: number;
  COLOR_BayerGR2GRAY: number;
  COLOR_BayerGR2RGB: number;
  COLOR_BayerGR2RGBA: number;
  COLOR_BayerGR2RGB_EA: number;
  COLOR_BayerGR2RGB_VNG: number;
  COLOR_BayerGRBG2BGR: number;
  COLOR_BayerGRBG2BGRA: number;
  COLOR_BayerGRBG2BGR_EA: number;
  COLOR_BayerGRBG2BGR_VNG: number;
  COLOR_BayerGRBG2GRAY: number;
  COLOR_BayerGRBG2RGB: number;
  COLOR_BayerGRBG2RGBA: number;
  COLOR_BayerGRBG2RGB_EA: number;
  COLOR_BayerGRBG2RGB_VNG: number;
  COLOR_BayerRG2BGR: number;
  COLOR_BayerRG2BGRA: number;
  COLOR_BayerRG2BGR_EA: number;
  COLOR_BayerRG2BGR_VNG: number;
  COLOR_BayerRG2GRAY: number;
  COLOR_BayerRG2RGB: number;
  COLOR_BayerRG2RGBA: number;
  COLOR_BayerRG2RGB_EA: number;
  COLOR_BayerRG2RGB_VNG: number;
  COLOR_BayerRGGB2BGR: number;
  COLOR_BayerRGGB2BGRA: number;
  COLOR_BayerRGGB2BGR_EA: number;
  COLOR_BayerRGGB2BGR_VNG: number;
  COLOR_BayerRGGB2GRAY: number;
  COLOR_BayerRGGB2RGB: number;
  COLOR_BayerRGGB2RGBA: number;
  COLOR_BayerRGGB2RGB_EA: number;
  COLOR_BayerRGGB2RGB_VNG: number;
  COLOR_COLORCVT_MAX: number;
  COLOR_GRAY2BGR: number;
  COLOR_GRAY2BGR555: number;
  COLOR_GRAY2BGR565: number;
  COLOR_GRAY2BGRA: number;
  COLOR_GRAY2RGB: number;
  COLOR_GRAY2RGBA: number;
  COLOR_HLS2BGR: number;
  COLOR_HLS2BGR_FULL: number;
  COLOR_HLS2RGB: number;
  COLOR_HLS2RGB_FULL: number;
  COLOR_HSV2BGR: number;
  COLOR_HSV2BGR_FULL: number;
  COLOR_HSV2RGB: number;
  COLOR_HSV2RGB_FULL: number;
  COLOR_LBGR2Lab: number;
  COLOR_LBGR2Luv: number;
  COLOR_LRGB2Lab: number;
  COLOR_LRGB2Luv: number;
  COLOR_Lab2BGR: number;
  COLOR_Lab2LBGR: number;
  COLOR_Lab2LRGB: number;
  COLOR_Lab2RGB: number;
  COLOR_Luv2BGR: number;
  COLOR_Luv2LBGR: number;
  COLOR_Luv2LRGB: number;
  COLOR_Luv2RGB: number;
  COLOR_Oklab2BGR: number;
  COLOR_Oklab2RGB: number;
  COLOR_RGB2BGR: number;
  COLOR_RGB2BGR555: number;
  COLOR_RGB2BGR565: number;
  COLOR_RGB2BGRA: number;
  COLOR_RGB2GRAY: number;
  COLOR_RGB2HLS: number;
  COLOR_RGB2HLS_FULL: number;
  COLOR_RGB2HSV: number;
  COLOR_RGB2HSV_FULL: number;
  COLOR_RGB2Lab: number;
  COLOR_RGB2Luv: number;
  COLOR_RGB2Oklab: number;
  COLOR_RGB2RGBA: number;
  COLOR_RGB2XYZ: number;
  COLOR_RGB2YCrCb: number;
  COLOR_RGB2YUV: number;
  COLOR_RGB2YUV_I420: number;
  COLOR_RGB2YUV_IYUV: number;
  COLOR_RGB2YUV_UYNV: number;
  COLOR_RGB2YUV_UYVY: number;
  COLOR_RGB2YUV_Y422: number;
  COLOR_RGB2YUV_YUNV: number;
  COLOR_RGB2YUV_YUY2: number;
  COLOR_RGB2YUV_YUYV: number;
  COLOR_RGB2YUV_YV12: number;
  COLOR_RGB2YUV_YVYU: number;
  COLOR_RGBA2BGR: number;
  COLOR_RGBA2BGR555: number;
  COLOR_RGBA2BGR565: number;
  COLOR_RGBA2BGRA: number;
  COLOR_RGBA2GRAY: number;
  COLOR_RGBA2RGB: number;
  COLOR_RGBA2YUV_I420: number;
  COLOR_RGBA2YUV_IYUV: number;
  COLOR_RGBA2YUV_UYNV: number;
  COLOR_RGBA2YUV_UYVY: number;
  COLOR_RGBA2YUV_Y422: number;
  COLOR_RGBA2YUV_YUNV: number;
  COLOR_RGBA2YUV_YUY2: number;
  COLOR_RGBA2YUV_YUYV: number;
  COLOR_RGBA2YUV_YV12: number;
  COLOR_RGBA2YUV_YVYU: number;
  COLOR_RGBA2mRGBA: number;
  COLOR_XYZ2BGR: number;
  COLOR_XYZ2RGB: number;
  COLOR_YCrCb2BGR: number;
  COLOR_YCrCb2RGB: number;
  COLOR_YUV2BGR: number;
  COLOR_YUV2BGRA_I420: number;
  COLOR_YUV2BGRA_IYUV: number;
  COLOR_YUV2BGRA_NV12: number;
  COLOR_YUV2BGRA_NV21: number;
  COLOR_YUV2BGRA_UYNV: number;
  COLOR_YUV2BGRA_UYVY: number;
  COLOR_YUV2BGRA_Y422: number;
  COLOR_YUV2BGRA_YUNV: number;
  COLOR_YUV2BGRA_YUY2: number;
  COLOR_YUV2BGRA_YUYV: number;
  COLOR_YUV2BGRA_YV12: number;
  COLOR_YUV2BGRA_YVYU: number;
  COLOR_YUV2BGR_I420: number;
  COLOR_YUV2BGR_IYUV: number;
  COLOR_YUV2BGR_NV12: number;
  COLOR_YUV2BGR_NV21: number;
  COLOR_YUV2BGR_UYNV: number;
  COLOR_YUV2BGR_UYVY: number;
  COLOR_YUV2BGR_Y422: number;
  COLOR_YUV2BGR_YUNV: number;
  COLOR_YUV2BGR_YUY2: number;
  COLOR_YUV2BGR_YUYV: number;
  COLOR_YUV2BGR_YV12: number;
  COLOR_YUV2BGR_YVYU: number;
  COLOR_YUV2GRAY_420: number;
  COLOR_YUV2GRAY_I420: number;
  COLOR_YUV2GRAY_IYUV: number;
  COLOR_YUV2GRAY_NV12: number;
  COLOR_YUV2GRAY_NV21: number;
  COLOR_YUV2GRAY_UYNV: number;
  COLOR_YUV2GRAY_UYVY: number;
  COLOR_YUV2GRAY_Y422: number;
  COLOR_YUV2GRAY_YUNV: number;
  COLOR_YUV2GRAY_YUY2: number;
  COLOR_YUV2GRAY_YUYV: number;
  COLOR_YUV2GRAY_YV12: number;
  COLOR_YUV2GRAY_YVYU: number;
  COLOR_YUV2RGB: number;
  COLOR_YUV2RGBA_I420: number;
  COLOR_YUV2RGBA_IYUV: number;
  COLOR_YUV2RGBA_NV12: number;
  COLOR_YUV2RGBA_NV21: number;
  COLOR_YUV2RGBA_UYNV: number;
  COLOR_YUV2RGBA_UYVY: number;
  COLOR_YUV2RGBA_Y422: number;
  COLOR_YUV2RGBA_YUNV: number;
  COLOR_YUV2RGBA_YUY2: number;
  COLOR_YUV2RGBA_YUYV: number;
  COLOR_YUV2RGBA_YV12: number;
  COLOR_YUV2RGBA_YVYU: number;
  COLOR_YUV2RGB_I420: number;
  COLOR_YUV2RGB_IYUV: number;
  COLOR_YUV2RGB_NV12: number;
  COLOR_YUV2RGB_NV21: number;
  COLOR_YUV2RGB_UYNV: number;
  COLOR_YUV2RGB_UYVY: number;
  COLOR_YUV2RGB_Y422: number;
  COLOR_YUV2RGB_YUNV: number;
  COLOR_YUV2RGB_YUY2: number;
  COLOR_YUV2RGB_YUYV: number;
  COLOR_YUV2RGB_YV12: number;
  COLOR_YUV2RGB_YVYU: number;
  COLOR_YUV420p2BGR: number;
  COLOR_YUV420p2BGRA: number;
  COLOR_YUV420p2GRAY: number;
  COLOR_YUV420p2RGB: number;
  COLOR_YUV420p2RGBA: number;
  COLOR_YUV420sp2BGR: number;
  COLOR_YUV420sp2BGRA: number;
  COLOR_YUV420sp2GRAY: number;
  COLOR_YUV420sp2RGB: number;
  COLOR_YUV420sp2RGBA: number;
  COLOR_mRGBA2RGBA: number;
  CONTOURS_MATCH_I1: number;
  CONTOURS_MATCH_I2: number;
  CONTOURS_MATCH_I3: number;
  COVAR_COLS: number;
  COVAR_NORMAL: number;
  COVAR_ROWS: number;
  COVAR_SCALE: number;
  COVAR_SCRAMBLED: number;
  COVAR_USE_AVG: number;
  COV_POLISHER: number;
  CirclesGridFinderParameters_ASYMMETRIC_GRID: number;
  CirclesGridFinderParameters_SYMMETRIC_GRID: number;
  DATA_LAYOUT_BLOCK: number;
  DATA_LAYOUT_NCDHW: number;
  DATA_LAYOUT_NCHW: number;
  DATA_LAYOUT_ND: number;
  DATA_LAYOUT_NDHWC: number;
  DATA_LAYOUT_NHWC: number;
  DATA_LAYOUT_PLANAR: number;
  DATA_LAYOUT_UNKNOWN: number;
  DCT_INVERSE: number;
  DCT_ROWS: number;
  DECOMP_CHOLESKY: number;
  DECOMP_EIG: number;
  DECOMP_LU: number;
  DECOMP_NORMAL: number;
  DECOMP_QR: number;
  DECOMP_SVD: number;
  DFT_COMPLEX_INPUT: number;
  DFT_COMPLEX_OUTPUT: number;
  DFT_INVERSE: number;
  DFT_REAL_OUTPUT: number;
  DFT_ROWS: number;
  DFT_SCALE: number;
  DISOpticalFlow_PRESET_FAST: number;
  DISOpticalFlow_PRESET_MEDIUM: number;
  DISOpticalFlow_PRESET_ULTRAFAST: number;
  DIST_C: number;
  DIST_FAIR: number;
  DIST_HUBER: number;
  DIST_L1: number;
  DIST_L12: number;
  DIST_L2: number;
  DIST_LABEL_CCOMP: number;
  DIST_LABEL_PIXEL: number;
  DIST_MASK_3: number;
  DIST_MASK_5: number;
  DIST_MASK_PRECISE: number;
  DIST_USER: number;
  DIST_WELSCH: number;
  DNN_LAYOUT_BLOCK: number;
  DNN_LAYOUT_NCDHW: number;
  DNN_LAYOUT_NCHW: number;
  DNN_LAYOUT_ND: number;
  DNN_LAYOUT_NDHWC: number;
  DNN_LAYOUT_NHWC: number;
  DNN_LAYOUT_PLANAR: number;
  DNN_LAYOUT_UNKNOWN: number;
  DescriptorMatcher_BRUTEFORCE: number;
  DescriptorMatcher_BRUTEFORCE_HAMMING: number;
  DescriptorMatcher_BRUTEFORCE_HAMMINGLUT: number;
  DescriptorMatcher_BRUTEFORCE_L1: number;
  DescriptorMatcher_BRUTEFORCE_SL2: number;
  DescriptorMatcher_FLANNBASED: number;
  DrawMatchesFlags_DEFAULT: number;
  DrawMatchesFlags_DRAW_OVER_OUTIMG: number;
  DrawMatchesFlags_DRAW_RICH_KEYPOINTS: number;
  DrawMatchesFlags_NOT_DRAW_SINGLE_POINTS: number;
  FILLED: number;
  FILTER_SCHARR: number;
  FLOODFILL_FIXED_RANGE: number;
  FLOODFILL_MASK_ONLY: number;
  FM_7POINT: number;
  FM_8POINT: number;
  FM_LMEDS: number;
  FM_RANSAC: number;
  FONT_HERSHEY_COMPLEX: number;
  FONT_HERSHEY_COMPLEX_SMALL: number;
  FONT_HERSHEY_DUPLEX: number;
  FONT_HERSHEY_PLAIN: number;
  FONT_HERSHEY_SCRIPT_COMPLEX: number;
  FONT_HERSHEY_SCRIPT_SIMPLEX: number;
  FONT_HERSHEY_SIMPLEX: number;
  FONT_HERSHEY_TRIPLEX: number;
  FONT_ITALIC: number;
  FaceRecognizerSF_FR_COSINE: number;
  FaceRecognizerSF_FR_NORM_L2: number;
  FastFeatureDetector_FAST_N: number;
  FastFeatureDetector_NONMAX_SUPPRESSION: number;
  FastFeatureDetector_THRESHOLD: number;
  FastFeatureDetector_TYPE_5_8: number;
  FastFeatureDetector_TYPE_7_12: number;
  FastFeatureDetector_TYPE_9_16: number;
  FileNode_EMPTY: number;
  FileNode_FLOAT: number;
  FileNode_FLOW: number;
  FileNode_INT: number;
  FileNode_MAP: number;
  FileNode_NAMED: number;
  FileNode_NONE: number;
  FileNode_REAL: number;
  FileNode_SEQ: number;
  FileNode_STR: number;
  FileNode_STRING: number;
  FileNode_TYPE_MASK: number;
  FileNode_UNIFORM: number;
  FileStorage_APPEND: number;
  FileStorage_BASE64: number;
  FileStorage_FORMAT_AUTO: number;
  FileStorage_FORMAT_JSON: number;
  FileStorage_FORMAT_MASK: number;
  FileStorage_FORMAT_XML: number;
  FileStorage_FORMAT_YAML: number;
  FileStorage_FORMAT_YAML_1_0: number;
  FileStorage_INSIDE_MAP: number;
  FileStorage_MEMORY: number;
  FileStorage_NAME_EXPECTED: number;
  FileStorage_READ: number;
  FileStorage_UNDEFINED: number;
  FileStorage_VALUE_EXPECTED: number;
  FileStorage_WRITE: number;
  FileStorage_WRITE_BASE64: number;
  Formatter_FMT_C: number;
  Formatter_FMT_CSV: number;
  Formatter_FMT_DEFAULT: number;
  Formatter_FMT_MATLAB: number;
  Formatter_FMT_NUMPY: number;
  Formatter_FMT_PYTHON: number;
  GC_BGD: number;
  GC_EVAL: number;
  GC_EVAL_FREEZE_MODEL: number;
  GC_FGD: number;
  GC_INIT_WITH_MASK: number;
  GC_INIT_WITH_RECT: number;
  GC_PR_BGD: number;
  GC_PR_FGD: number;
  GEMM_1_T: number;
  GEMM_2_T: number;
  GEMM_3_T: number;
  HISTCMP_BHATTACHARYYA: number;
  HISTCMP_CHISQR: number;
  HISTCMP_CHISQR_ALT: number;
  HISTCMP_CORREL: number;
  HISTCMP_HELLINGER: number;
  HISTCMP_INTERSECT: number;
  HISTCMP_KL_DIV: number;
  HOUGH_GRADIENT: number;
  HOUGH_GRADIENT_ALT: number;
  HOUGH_MULTI_SCALE: number;
  HOUGH_PROBABILISTIC: number;
  HOUGH_STANDARD: number;
  INPAINT_NS: number;
  INPAINT_TELEA: number;
  INTERSECT_FULL: number;
  INTERSECT_NONE: number;
  INTERSECT_PARTIAL: number;
  INTER_AREA: number;
  INTER_BITS: number;
  INTER_BITS2: number;
  INTER_CUBIC: number;
  INTER_LANCZOS4: number;
  INTER_LINEAR: number;
  INTER_LINEAR_EXACT: number;
  INTER_MAX: number;
  INTER_NEAREST: number;
  INTER_NEAREST_EXACT: number;
  INTER_TAB_SIZE: number;
  INTER_TAB_SIZE2: number;
  KMEANS_PP_CENTERS: number;
  KMEANS_RANDOM_CENTERS: number;
  KMEANS_USE_INITIAL_LABELS: number;
  LDR_SIZE: number;
  LG_ALIKED: number;
  LG_DISK: number;
  LG_NORM_MAX_SIDE: number;
  LG_NORM_MODEL: number;
  LINE_4: number;
  LINE_8: number;
  LINE_AA: number;
  LINK_RUNS: number;
  LMEDS: number;
  LOCAL_OPTIM_GC: number;
  LOCAL_OPTIM_INNER_AND_ITER_LO: number;
  LOCAL_OPTIM_INNER_LO: number;
  LOCAL_OPTIM_NULL: number;
  LOCAL_OPTIM_SIGMA: number;
  LSD_REFINE_ADV: number;
  LSD_REFINE_NONE: number;
  LSD_REFINE_STD: number;
  LSQ_POLISHER: number;
  MAGSAC: number;
  MARKER_CROSS: number;
  MARKER_DIAMOND: number;
  MARKER_SQUARE: number;
  MARKER_STAR: number;
  MARKER_TILTED_CROSS: number;
  MARKER_TRIANGLE_DOWN: number;
  MARKER_TRIANGLE_UP: number;
  MIXED_CLONE: number;
  MIXED_CLONE_WIDE: number;
  MONOCHROME_TRANSFER: number;
  MONOCHROME_TRANSFER_WIDE: number;
  MORPH_BLACKHAT: number;
  MORPH_CLOSE: number;
  MORPH_CROSS: number;
  MORPH_DIAMOND: number;
  MORPH_DILATE: number;
  MORPH_ELLIPSE: number;
  MORPH_ERODE: number;
  MORPH_GRADIENT: number;
  MORPH_HITMISS: number;
  MORPH_OPEN: number;
  MORPH_RECT: number;
  MORPH_TOPHAT: number;
  MOTION_AFFINE: number;
  MOTION_EUCLIDEAN: number;
  MOTION_HOMOGRAPHY: number;
  MOTION_TRANSLATION: number;
  MST_KRUSKAL: number;
  MST_PRIM: number;
  MatShape_MAX_DIMS: number;
  Mat_AUTO_STEP: number;
  Mat_CONTINUOUS_FLAG: number;
  Mat_DEPTH_MASK: number;
  Mat_MAGIC_MASK: number;
  Mat_MAGIC_VAL: number;
  Mat_SUBMATRIX_FLAG: number;
  Mat_TYPE_MASK: number;
  MatrixType_AUTO: number;
  MatrixType_DENSE: number;
  MatrixType_SPARSE: number;
  NEIGH_FLANN_KNN: number;
  NEIGH_FLANN_RADIUS: number;
  NEIGH_GRID: number;
  NONE_POLISHER: number;
  NORMAL_CLONE: number;
  NORMAL_CLONE_WIDE: number;
  NORMCONV_FILTER: number;
  NORM_HAMMING: number;
  NORM_HAMMING2: number;
  NORM_INF: number;
  NORM_L1: number;
  NORM_L2: number;
  NORM_L2SQR: number;
  NORM_MINMAX: number;
  NORM_RELATIVE: number;
  NORM_TYPE_MASK: number;
  OPTFLOW_FARNEBACK_GAUSSIAN: number;
  OPTFLOW_LK_GET_MIN_EIGENVALS: number;
  OPTFLOW_USE_INITIAL_FLOW: number;
  ORB_FAST_SCORE: number;
  ORB_HARRIS_SCORE: number;
  PCA_DATA_AS_COL: number;
  PCA_DATA_AS_ROW: number;
  PCA_USE_AVG: number;
  PROJ_SPHERICAL_EQRECT: number;
  PROJ_SPHERICAL_ORTHO: number;
  PUT_TEXT_ALIGN_CENTER: number;
  PUT_TEXT_ALIGN_LEFT: number;
  PUT_TEXT_ALIGN_MASK: number;
  PUT_TEXT_ALIGN_RIGHT: number;
  PUT_TEXT_ORIGIN_BL: number;
  PUT_TEXT_ORIGIN_TL: number;
  PUT_TEXT_WRAP: number;
  Param_ALGORITHM: number;
  Param_BOOLEAN: number;
  Param_FLOAT: number;
  Param_INT: number;
  Param_MAT: number;
  Param_MAT_VECTOR: number;
  Param_REAL: number;
  Param_SCALAR: number;
  Param_STRING: number;
  Param_UCHAR: number;
  Param_UINT64: number;
  Param_UNSIGNED_INT: number;
  QRCodeEncoder_CORRECT_LEVEL_H: number;
  QRCodeEncoder_CORRECT_LEVEL_L: number;
  QRCodeEncoder_CORRECT_LEVEL_M: number;
  QRCodeEncoder_CORRECT_LEVEL_Q: number;
  QRCodeEncoder_ECI_SHIFT_JIS: number;
  QRCodeEncoder_ECI_UTF8: number;
  QRCodeEncoder_MODE_ALPHANUMERIC: number;
  QRCodeEncoder_MODE_AUTO: number;
  QRCodeEncoder_MODE_BYTE: number;
  QRCodeEncoder_MODE_ECI: number;
  QRCodeEncoder_MODE_KANJI: number;
  QRCodeEncoder_MODE_NUMERIC: number;
  QRCodeEncoder_MODE_STRUCTURED_APPEND: number;
  QUAT_ASSUME_NOT_UNIT: number;
  QUAT_ASSUME_UNIT: number;
  QuatEnum_EULER_ANGLES_MAX_VALUE: number;
  QuatEnum_EXT_XYX: number;
  QuatEnum_EXT_XYZ: number;
  QuatEnum_EXT_XZX: number;
  QuatEnum_EXT_XZY: number;
  QuatEnum_EXT_YXY: number;
  QuatEnum_EXT_YXZ: number;
  QuatEnum_EXT_YZX: number;
  QuatEnum_EXT_YZY: number;
  QuatEnum_EXT_ZXY: number;
  QuatEnum_EXT_ZXZ: number;
  QuatEnum_EXT_ZYX: number;
  QuatEnum_EXT_ZYZ: number;
  QuatEnum_INT_XYX: number;
  QuatEnum_INT_XYZ: number;
  QuatEnum_INT_XZX: number;
  QuatEnum_INT_XZY: number;
  QuatEnum_INT_YXY: number;
  QuatEnum_INT_YXZ: number;
  QuatEnum_INT_YZX: number;
  QuatEnum_INT_YZY: number;
  QuatEnum_INT_ZXY: number;
  QuatEnum_INT_ZXZ: number;
  QuatEnum_INT_ZYX: number;
  QuatEnum_INT_ZYZ: number;
  RANSAC: number;
  RECURS_FILTER: number;
  REDUCE_AVG: number;
  REDUCE_L1: number;
  REDUCE_L2: number;
  REDUCE_LOG_SUM: number;
  REDUCE_LOG_SUM_EXP: number;
  REDUCE_MAX: number;
  REDUCE_MIN: number;
  REDUCE_PROD: number;
  REDUCE_SUM: number;
  REDUCE_SUM2: number;
  RETR_CCOMP: number;
  RETR_EXTERNAL: number;
  RETR_FLOODFILL: number;
  RETR_LIST: number;
  RETR_TREE: number;
  RHO: number;
  RNG_NORMAL: number;
  RNG_UNIFORM: number;
  ROTATE_180: number;
  ROTATE_90_CLOCKWISE: number;
  ROTATE_90_COUNTERCLOCKWISE: number;
  SAC_METHOD_RANSAC: number;
  SAC_MODEL_PLANE: number;
  SAC_MODEL_SPHERE: number;
  SAMPLING_NAPSAC: number;
  SAMPLING_PROGRESSIVE_NAPSAC: number;
  SAMPLING_PROSAC: number;
  SAMPLING_UNIFORM: number;
  SCORE_METHOD_LMEDS: number;
  SCORE_METHOD_MAGSAC: number;
  SCORE_METHOD_MSAC: number;
  SCORE_METHOD_RANSAC: number;
  SOLVELP_LOST: number;
  SOLVELP_MULTI: number;
  SOLVELP_SINGLE: number;
  SOLVELP_UNBOUNDED: number;
  SOLVELP_UNFEASIBLE: number;
  SOLVEPNP_AP3P: number;
  SOLVEPNP_EPNP: number;
  SOLVEPNP_IPPE: number;
  SOLVEPNP_IPPE_SQUARE: number;
  SOLVEPNP_ITERATIVE: number;
  SOLVEPNP_MAX_COUNT: number;
  SOLVEPNP_P3P: number;
  SOLVEPNP_SQPNP: number;
  SORT_ASCENDING: number;
  SORT_DESCENDING: number;
  SORT_EVERY_COLUMN: number;
  SORT_EVERY_ROW: number;
  STEREO_ZERO_DISPARITY: number;
  SVD_FULL_UV: number;
  SVD_MODIFY_A: number;
  SVD_NO_UV: number;
  SparseMat_HASH_BIT: number;
  SparseMat_HASH_SCALE: number;
  SparseMat_MAGIC_VAL: number;
  SparseMat_MAX_DIM: number;
  StereoBM_PREFILTER_NORMALIZED_RESPONSE: number;
  StereoBM_PREFILTER_XSOBEL: number;
  StereoMatcher_DISP_SCALE: number;
  StereoMatcher_DISP_SHIFT: number;
  StereoSGBM_MODE_HH: number;
  StereoSGBM_MODE_HH4: number;
  StereoSGBM_MODE_SGBM: number;
  StereoSGBM_MODE_SGBM_3WAY: number;
  Subdiv2D_NEXT_AROUND_DST: number;
  Subdiv2D_NEXT_AROUND_LEFT: number;
  Subdiv2D_NEXT_AROUND_ORG: number;
  Subdiv2D_NEXT_AROUND_RIGHT: number;
  Subdiv2D_PREV_AROUND_DST: number;
  Subdiv2D_PREV_AROUND_LEFT: number;
  Subdiv2D_PREV_AROUND_ORG: number;
  Subdiv2D_PREV_AROUND_RIGHT: number;
  Subdiv2D_PTLOC_ERROR: number;
  Subdiv2D_PTLOC_INSIDE: number;
  Subdiv2D_PTLOC_ON_EDGE: number;
  Subdiv2D_PTLOC_OUTSIDE_RECT: number;
  Subdiv2D_PTLOC_VERTEX: number;
  THRESH_BINARY: number;
  THRESH_BINARY_INV: number;
  THRESH_DRYRUN: number;
  THRESH_MASK: number;
  THRESH_OTSU: number;
  THRESH_TOZERO: number;
  THRESH_TOZERO_INV: number;
  THRESH_TRIANGLE: number;
  THRESH_TRUNC: number;
  TM_CCOEFF: number;
  TM_CCOEFF_NORMED: number;
  TM_CCORR: number;
  TM_CCORR_NORMED: number;
  TM_SQDIFF: number;
  TM_SQDIFF_NORMED: number;
  TermCriteria_COUNT: number;
  TermCriteria_EPS: number;
  TermCriteria_MAX_ITER: number;
  UMatData_ASYNC_CLEANUP: number;
  UMatData_COPY_ON_MAP: number;
  UMatData_DEVICE_COPY_OBSOLETE: number;
  UMatData_DEVICE_MEM_MAPPED: number;
  UMatData_HOST_COPY_OBSOLETE: number;
  UMatData_TEMP_COPIED_UMAT: number;
  UMatData_TEMP_UMAT: number;
  UMatData_USER_ALLOCATED: number;
  UMat_AUTO_STEP: number;
  UMat_CONTINUOUS_FLAG: number;
  UMat_DEPTH_MASK: number;
  UMat_MAGIC_MASK: number;
  UMat_MAGIC_VAL: number;
  UMat_SUBMATRIX_FLAG: number;
  UMat_TYPE_MASK: number;
  USAC_ACCURATE: number;
  USAC_DEFAULT: number;
  USAC_FAST: number;
  USAC_FM_8PTS: number;
  USAC_MAGSAC: number;
  USAC_PARALLEL: number;
  USAC_PROSAC: number;
  USAGE_ALLOCATE_DEVICE_MEMORY: number;
  USAGE_ALLOCATE_HOST_MEMORY: number;
  USAGE_ALLOCATE_SHARED_MEMORY: number;
  USAGE_DEFAULT: number;
  VariableType_LINEAR: number;
  VariableType_SE3: number;
  VariableType_SO3: number;
  WARP_FILL_OUTLIERS: number;
  WARP_INVERSE_MAP: number;
  WARP_POLAR_LINEAR: number;
  WARP_POLAR_LOG: number;
  WARP_RELATIVE_MAP: number;
  _InputArray_CUDA_GPU_MAT: number;
  _InputArray_CUDA_GPU_MATND: number;
  _InputArray_CUDA_HOST_MEM: number;
  _InputArray_FIXED_SIZE: number;
  _InputArray_FIXED_TYPE: number;
  _InputArray_KIND_MASK: number;
  _InputArray_KIND_SHIFT: number;
  _InputArray_MAT: number;
  _InputArray_MATX: number;
  _InputArray_NONE: number;
  _InputArray_OPENGL_BUFFER: number;
  _InputArray_STD_ARRAY_MAT: number;
  _InputArray_STD_BOOL_VECTOR: number;
  _InputArray_STD_VECTOR: number;
  _InputArray_STD_VECTOR_CUDA_GPU_MAT: number;
  _InputArray_STD_VECTOR_CUDA_GPU_MAT_ND: number;
  _InputArray_STD_VECTOR_MAT: number;
  _InputArray_STD_VECTOR_UMAT: number;
  _InputArray_STD_VECTOR_VECTOR: number;
  _InputArray_UMAT: number;
  _OutputArray_DEPTH_MASK_16BF: number;
  _OutputArray_DEPTH_MASK_16F: number;
  _OutputArray_DEPTH_MASK_16S: number;
  _OutputArray_DEPTH_MASK_16U: number;
  _OutputArray_DEPTH_MASK_32F: number;
  _OutputArray_DEPTH_MASK_32S: number;
  _OutputArray_DEPTH_MASK_32U: number;
  _OutputArray_DEPTH_MASK_64F: number;
  _OutputArray_DEPTH_MASK_64S: number;
  _OutputArray_DEPTH_MASK_64U: number;
  _OutputArray_DEPTH_MASK_8S: number;
  _OutputArray_DEPTH_MASK_8U: number;
  _OutputArray_DEPTH_MASK_ALL: number;
  _OutputArray_DEPTH_MASK_ALL_16F: number;
  _OutputArray_DEPTH_MASK_ALL_BUT_8S: number;
  _OutputArray_DEPTH_MASK_BOOL: number;
  _OutputArray_DEPTH_MASK_FLT: number;
  __UMAT_USAGE_FLAGS_32BIT: number;
  BadAlign: number;
  BadAlphaChannel: number;
  BadCOI: number;
  BadCallBack: number;
  BadDataPtr: number;
  BadDepth: number;
  BadImageSize: number;
  BadModelOrChSeq: number;
  BadNumChannel1U: number;
  BadNumChannels: number;
  BadOffset: number;
  BadOrder: number;
  BadOrigin: number;
  BadROISize: number;
  BadStep: number;
  BadTileSize: number;
  GpuApiCallError: number;
  GpuNotSupported: number;
  HeaderIsNull: number;
  MaskIsTiled: number;
  OpenCLApiCallError: number;
  OpenCLDoubleNotSupported: number;
  OpenCLInitError: number;
  OpenCLNoAMDBlasFft: number;
  OpenGlApiCallError: number;
  OpenGlNotSupported: number;
  StsAssert: number;
  StsAutoTrace: number;
  StsBackTrace: number;
  StsBadArg: number;
  StsBadFlag: number;
  StsBadFunc: number;
  StsBadMask: number;
  StsBadMemBlock: number;
  StsBadPoint: number;
  StsBadSize: number;
  StsDivByZero: number;
  StsError: number;
  StsFilterOffsetErr: number;
  StsFilterStructContentErr: number;
  StsInplaceNotSupported: number;
  StsInternal: number;
  StsKernelStructContentErr: number;
  StsNoConv: number;
  StsNoMem: number;
  StsNotImplemented: number;
  StsNullPtr: number;
  StsObjectNotFound: number;
  StsOk: number;
  StsOutOfRange: number;
  StsParseError: number;
  StsUnmatchedFormats: number;
  StsUnmatchedSizes: number;
  StsUnsupportedFormat: number;
  StsVecLengthErr: number;
  CORNER_REFINE_APRILTAG: number;
  CORNER_REFINE_CONTOUR: number;
  CORNER_REFINE_NONE: number;
  CORNER_REFINE_SUBPIX: number;
  DICT_4X4_100: number;
  DICT_4X4_1000: number;
  DICT_4X4_250: number;
  DICT_4X4_50: number;
  DICT_5X5_100: number;
  DICT_5X5_1000: number;
  DICT_5X5_250: number;
  DICT_5X5_50: number;
  DICT_6X6_100: number;
  DICT_6X6_1000: number;
  DICT_6X6_250: number;
  DICT_6X6_50: number;
  DICT_7X7_100: number;
  DICT_7X7_1000: number;
  DICT_7X7_250: number;
  DICT_7X7_50: number;
  DICT_APRILTAG_16h5: number;
  DICT_APRILTAG_25h9: number;
  DICT_APRILTAG_36h10: number;
  DICT_APRILTAG_36h11: number;
  DICT_ARUCO_MIP_36h12: number;
  DICT_ARUCO_ORIGINAL: number;
  CCM_AFFINE: number;
  CCM_LINEAR: number;
  COLORCHECKER_DIGITAL_SG: number;
  COLORCHECKER_MACBETH: number;
  COLORCHECKER_VINYL: number;
  COLOR_SPACE_ADOBE_RGB: number;
  COLOR_SPACE_ADOBE_RGBL: number;
  COLOR_SPACE_APPLE_RGB: number;
  COLOR_SPACE_APPLE_RGBL: number;
  COLOR_SPACE_DCI_P3_RGB: number;
  COLOR_SPACE_DCI_P3_RGBL: number;
  COLOR_SPACE_LAB_A_10: number;
  COLOR_SPACE_LAB_A_2: number;
  COLOR_SPACE_LAB_D50_10: number;
  COLOR_SPACE_LAB_D50_2: number;
  COLOR_SPACE_LAB_D55_10: number;
  COLOR_SPACE_LAB_D55_2: number;
  COLOR_SPACE_LAB_D65_10: number;
  COLOR_SPACE_LAB_D65_2: number;
  COLOR_SPACE_LAB_D75_10: number;
  COLOR_SPACE_LAB_D75_2: number;
  COLOR_SPACE_LAB_E_10: number;
  COLOR_SPACE_LAB_E_2: number;
  COLOR_SPACE_PRO_PHOTO_RGB: number;
  COLOR_SPACE_PRO_PHOTO_RGBL: number;
  COLOR_SPACE_REC_2020_RGB: number;
  COLOR_SPACE_REC_2020_RGBL: number;
  COLOR_SPACE_REC_709_RGB: number;
  COLOR_SPACE_REC_709_RGBL: number;
  COLOR_SPACE_SRGB: number;
  COLOR_SPACE_SRGBL: number;
  COLOR_SPACE_WIDE_GAMUT_RGB: number;
  COLOR_SPACE_WIDE_GAMUT_RGBL: number;
  COLOR_SPACE_XYZ_A_10: number;
  COLOR_SPACE_XYZ_A_2: number;
  COLOR_SPACE_XYZ_D50_10: number;
  COLOR_SPACE_XYZ_D50_2: number;
  COLOR_SPACE_XYZ_D55_10: number;
  COLOR_SPACE_XYZ_D55_2: number;
  COLOR_SPACE_XYZ_D65_10: number;
  COLOR_SPACE_XYZ_D65_2: number;
  COLOR_SPACE_XYZ_D75_10: number;
  COLOR_SPACE_XYZ_D75_2: number;
  COLOR_SPACE_XYZ_E_10: number;
  COLOR_SPACE_XYZ_E_2: number;
  DISTANCE_CIE2000: number;
  DISTANCE_CIE76: number;
  DISTANCE_CIE94_GRAPHIC_ARTS: number;
  DISTANCE_CIE94_TEXTILES: number;
  DISTANCE_CMC_1TO1: number;
  DISTANCE_CMC_2TO1: number;
  DISTANCE_RGB: number;
  DISTANCE_RGBL: number;
  INITIAL_METHOD_LEAST_SQUARE: number;
  INITIAL_METHOD_WHITE_BALANCE: number;
  LINEARIZATION_COLORLOGPOLYFIT: number;
  LINEARIZATION_COLORPOLYFIT: number;
  LINEARIZATION_GAMMA: number;
  LINEARIZATION_GRAYLOGPOLYFIT: number;
  LINEARIZATION_GRAYPOLYFIT: number;
  LINEARIZATION_IDENTITY: number;
  TEST_CUSTOM: number;
  TEST_EQ: number;
  TEST_GE: number;
  TEST_GT: number;
  TEST_LE: number;
  TEST_LT: number;
  TEST_NE: number;
  TrackerSamplerCSC_MODE_DETECT: number;
  TrackerSamplerCSC_MODE_INIT_NEG: number;
  TrackerSamplerCSC_MODE_INIT_POS: number;
  TrackerSamplerCSC_MODE_TRACK_NEG: number;
  TrackerSamplerCSC_MODE_TRACK_POS: number;
  ACTIV_ACOSH: number;
  ACTIV_ASINH: number;
  ACTIV_ATANH: number;
  ACTIV_BNLL: number;
  ACTIV_CLIP: number;
  ACTIV_COS: number;
  ACTIV_COSH: number;
  ACTIV_ELU: number;
  ACTIV_ERF: number;
  ACTIV_EXP: number;
  ACTIV_GELU: number;
  ACTIV_GELU_APPROX: number;
  ACTIV_HARDSIGMOID: number;
  ACTIV_HARDSWISH: number;
  ACTIV_LOG: number;
  ACTIV_MISH: number;
  ACTIV_NONE: number;
  ACTIV_RELU: number;
  ACTIV_SIGMOID: number;
  ACTIV_SIN: number;
  ACTIV_SINH: number;
  ACTIV_SOFTPLUS: number;
  ACTIV_SWISH: number;
  ACTIV_TAN: number;
  ACTIV_TANH: number;
  AUTO_PAD_NONE: number;
  AUTO_PAD_SAME_LOWER: number;
  AUTO_PAD_SAME_UPPER: number;
  AUTO_PAD_VALID: number;
  DNN_ARG_CONST: number;
  DNN_ARG_EMPTY: number;
  DNN_ARG_INPUT: number;
  DNN_ARG_OUTPUT: number;
  DNN_ARG_PATTERN: number;
  DNN_ARG_TEMP: number;
  DNN_BACKEND_CANN: number;
  DNN_BACKEND_CUDA: number;
  DNN_BACKEND_DEFAULT: number;
  DNN_BACKEND_INFERENCE_ENGINE: number;
  DNN_BACKEND_OPENCV: number;
  DNN_BACKEND_TIMVX: number;
  DNN_BACKEND_VKCOM: number;
  DNN_BACKEND_WEBNN: number;
  DNN_MODEL_GENERIC: number;
  DNN_MODEL_ONNX: number;
  DNN_MODEL_TFLITE: number;
  DNN_PMODE_CROP_CENTER: number;
  DNN_PMODE_LETTERBOX: number;
  DNN_PMODE_NULL: number;
  DNN_PROFILE_DETAILED: number;
  DNN_PROFILE_NONE: number;
  DNN_PROFILE_SUMMARY: number;
  DNN_TARGET_CPU: number;
  DNN_TARGET_CPU_FP16: number;
  DNN_TARGET_CUDA: number;
  DNN_TARGET_CUDA_FP16: number;
  DNN_TARGET_FPGA: number;
  DNN_TARGET_HDDL: number;
  DNN_TARGET_MYRIAD: number;
  DNN_TARGET_NPU: number;
  DNN_TARGET_OPENCL: number;
  DNN_TARGET_OPENCL_FP16: number;
  DNN_TARGET_VULKAN: number;
  DNN_TRACE_ALL: number;
  DNN_TRACE_NONE: number;
  DNN_TRACE_OP: number;
  ENGINE_AUTO: number;
  ENGINE_OPENCV: number;
  ENGINE_ORT: number;
  LOSS_REDUCTION_MEAN: number;
  LOSS_REDUCTION_NONE: number;
  LOSS_REDUCTION_SUM: number;
  NaryEltwiseLayer_OPERATION_ADD: number;
  NaryEltwiseLayer_OPERATION_AND: number;
  NaryEltwiseLayer_OPERATION_BITSHIFT: number;
  NaryEltwiseLayer_OPERATION_BITWISE_AND: number;
  NaryEltwiseLayer_OPERATION_BITWISE_OR: number;
  NaryEltwiseLayer_OPERATION_BITWISE_XOR: number;
  NaryEltwiseLayer_OPERATION_DIV: number;
  NaryEltwiseLayer_OPERATION_EQUAL: number;
  NaryEltwiseLayer_OPERATION_FMOD: number;
  NaryEltwiseLayer_OPERATION_GREATER: number;
  NaryEltwiseLayer_OPERATION_GREATER_EQUAL: number;
  NaryEltwiseLayer_OPERATION_LESS: number;
  NaryEltwiseLayer_OPERATION_LESS_EQUAL: number;
  NaryEltwiseLayer_OPERATION_MAX: number;
  NaryEltwiseLayer_OPERATION_MEAN: number;
  NaryEltwiseLayer_OPERATION_MIN: number;
  NaryEltwiseLayer_OPERATION_MOD: number;
  NaryEltwiseLayer_OPERATION_NOT_EQUAL: number;
  NaryEltwiseLayer_OPERATION_OR: number;
  NaryEltwiseLayer_OPERATION_POW: number;
  NaryEltwiseLayer_OPERATION_PRELU: number;
  NaryEltwiseLayer_OPERATION_PROD: number;
  NaryEltwiseLayer_OPERATION_SUB: number;
  NaryEltwiseLayer_OPERATION_SUM: number;
  NaryEltwiseLayer_OPERATION_WHERE: number;
  NaryEltwiseLayer_OPERATION_XOR: number;
  Reduce2Layer_ReduceType_L1: number;
  Reduce2Layer_ReduceType_L2: number;
  Reduce2Layer_ReduceType_LOG_SUM: number;
  Reduce2Layer_ReduceType_LOG_SUM_EXP: number;
  Reduce2Layer_ReduceType_MAX: number;
  Reduce2Layer_ReduceType_MEAN: number;
  Reduce2Layer_ReduceType_MIN: number;
  Reduce2Layer_ReduceType_PROD: number;
  Reduce2Layer_ReduceType_SUM: number;
  Reduce2Layer_ReduceType_SUM_SQUARE: number;
  SoftNMSMethod_SOFTNMS_GAUSSIAN: number;
  SoftNMSMethod_SOFTNMS_LINEAR: number;
  FISHEYE_CALIB_CHECK_COND: number;
  FISHEYE_CALIB_FIX_FOCAL_LENGTH: number;
  FISHEYE_CALIB_FIX_INTRINSIC: number;
  FISHEYE_CALIB_FIX_K1: number;
  FISHEYE_CALIB_FIX_K2: number;
  FISHEYE_CALIB_FIX_K3: number;
  FISHEYE_CALIB_FIX_K4: number;
  FISHEYE_CALIB_FIX_PRINCIPAL_POINT: number;
  FISHEYE_CALIB_FIX_SKEW: number;
  FISHEYE_CALIB_RECOMPUTE_EXTRINSIC: number;
  FISHEYE_CALIB_USE_INTRINSIC_GUESS: number;
  FISHEYE_CALIB_ZERO_DISPARITY: number;
  MCC24: number;
  SG140: number;
  VINYL18: number;
  ENUM_LOG_LEVEL_FORCE_INT: number;
  LOG_LEVEL_DEBUG: number;
  LOG_LEVEL_ERROR: number;
  LOG_LEVEL_FATAL: number;
  LOG_LEVEL_INFO: number;
  LOG_LEVEL_SILENT: number;
  LOG_LEVEL_VERBOSE: number;
  LOG_LEVEL_WARNING: number;
}

export type CV = WasmModule & typeof RuntimeExports & EmbindModule;
export default function CVFactory (options?: unknown): Promise<CV>;
