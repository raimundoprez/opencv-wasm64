import type {Mat, Range, Point, Size, Rect, RotatedRect, Point2f, Size2f, Scalar, MinMaxLoc, Circle, TermCriteria} from './opencv_js';

declare module './opencv_js' {
	export interface VideoCapture {
		video: HTMLVideoElement;
		read(frame: Mat): void;
	}

	interface EmbindModule {
		imread(imageSource: HTMLImageElement | HTMLCanvasElement | OffscreenCanvas | string): Mat;
		imshow(canvasSource: HTMLCanvasElement | string, mat: Mat): void;
		VideoCapture: new (videoSource: HTMLVideoElement | string) => VideoCapture;
		Range: new (start?: number, end?: number) => Range;
		Point: new (x?: number, y?: number) => Point;
		Size: new (width?: number, height?: number) => Size;
		Rect: {
			new (): Rect;
			new (rect: Rect): Rect;
			new (point: Point, size: Size): Rect;
			new (x: number, y: number, width: number, height: number): Rect;
		};
		RotatedRect: {
			new (): RotatedRect;
			new (center: Point2f, size: Size2f, angle: number): RotatedRect;
			points: EmbindModule['rotatedRectPoints'];
			boundingRect: EmbindModule['rotatedRectBoundingRect'];
			boundingRect2f: EmbindModule['rotatedRectBoundingRect2f'];
		};
		Scalar: {
			new (v0?: number, v1?: number, v2?: number, v3?: number): Scalar;
			all(v: number): Scalar;
		};
		MinMaxLoc: {
			new (): MinMaxLoc;
			new (minVal: number, maxVal: number, minLoc: Point, maxLoc: Point): MinMaxLoc;
		};
		Circle: {
			new (): Circle;
			new (center: Point2f, radius: number): Circle;
		};
		TermCriteria: {
			new (): TermCriteria;
			new (type: number, maxCount: number, epsilon: number): TermCriteria;
		};
		matFromArray(rows: number, cols: number, type: number, array: ArrayLike<number> | ArrayBufferView): Mat;
		matFromImageData(imageData: ImageData): Mat;
	}
}