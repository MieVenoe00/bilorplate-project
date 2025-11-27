import type { VoidComponent } from "solid-js";
import { controls } from "../scripts/stores";
import { Folder } from "./folder";
import { RangeInput } from "./inputs/range-input";

/** Component for the sketch controls */
const Sketch: VoidComponent = () => (
	<Folder title="Sketch" open={true}>
		<RangeInput
			label="circle radius"
			min={1}
			max={100}
			step={0.1}
			value={controls.circleRadius}
			onChange={(value) => {
				controls.circleRadius = value;
			}}
		/>

		<RangeInput
			label="circle speed"
			min={0.000_01}
			max={0.1}
			step={0.000_01}
			value={controls.circleSpeed}
			onChange={(value) => {
				controls.circleSpeed = value;
			}}
		/>

		<RangeInput
			label="circle movement"
			min={1}
			max={100}
			step={1}
			value={controls.circleMovement}
			onChange={(value) => {
				controls.circleMovement = value;
			}}
		/>

		<RangeInput
			label="circle count"
			min={1}
			max={300}
			step={1}
			value={controls.circleCount}
			onChange={(value) => {
				controls.circleCount = value;
			}}
		/>

		<RangeInput
			label="square size"
			min={1}
			max={100}
			step={0.1}
			value={controls.squareSize}
			onChange={(value) => {
				controls.squareSize = value;
			}}
		/>

		<RangeInput
			label="square speed"
			min={0.000_01}
			max={0.1}
			step={0.000_01}
			value={controls.squareSpeed}
			onChange={(value) => {
				controls.squareSpeed = value;
			}}
		/>

		<RangeInput
			label="square movement"
			min={1}
			max={100}
			step={1}
			value={controls.squareMovement}
			onChange={(value) => {
				controls.squareMovement = value;
			}}
		/>

		<RangeInput
			label="square count"
			min={1}
			max={300}
			step={1}
			value={controls.squareCount}
			onChange={(value) => {
				controls.squareCount = value;
			}}
		/>
	</Folder>
);

export { Sketch };
