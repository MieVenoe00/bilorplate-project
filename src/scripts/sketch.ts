import type P5 from "p5";
import { controls } from "./stores";
// import { color } from "bun";

/** Sets up the sketch */
const setup = async (p5: typeof P5.prototype): Promise<void> => {
	const { width, height } = controls;
	p5.colorMode(p5.RGB);
	p5.createCanvas(width, height);
};

/** Draws the sketch to the canvas */
const draw = (p5: typeof P5.prototype): void => {
	const {
		currentFrame,
		circleRadius,
		circleSpeed,
		circleMovement,
		squareSize,
		squareMovement,
		circleCount,
		squareCount,
	} = controls;

	const colorArray = ["#FF79B4", "#FF63A8", "#E33984", "#E3ABC4", "#E30064", "#CE6F99"];

	p5.background("#FFDBEB");
	p5.noStroke();

	const centerX = p5.width * 0.5;
	const centerY = p5.height * 0.5;

	for (let i = 0; i < circleCount; i += 1) {
		const randomSpeed = p5.random(circleSpeed - 0.001, circleSpeed + 0.001);
		const x = circleMovement * p5.sin(currentFrame * randomSpeed) + p5.random(-centerX, centerX);
		const y = circleMovement * p5.cos(currentFrame * randomSpeed) + p5.random(-centerY, centerY);

		p5.fill(p5.random(colorArray));
		p5.circle(centerX + x, centerY + y, circleRadius);
	}

	for (let i = 0; i < squareCount; i += 1) {
		const randomSpeed = p5.random(circleSpeed - 0.001, circleSpeed + 0.001);
		const xsquare =
			squareMovement * p5.cos(currentFrame * randomSpeed) + p5.random(-centerX, centerX);
		const ysquare =
			squareMovement * p5.sin(currentFrame * randomSpeed) + p5.random(-centerY, centerY);

		p5.fill(p5.random(colorArray));
		p5.square(centerX + xsquare, centerY + ysquare, squareSize);
	}
};

export { draw, setup };
