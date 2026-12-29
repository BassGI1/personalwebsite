import Back from "../assets/images/back.png"
import { fontSizeDownString } from "../data/DoNotOpen"

export default function TextFile({ text, close }) {
	const isSmallerText = text.includes(fontSizeDownString)

	return (
		<div
			className={`textfile-background-div ${isSmallerText ? "textfile-background-div-smaller-text" : ""}`}
		>
			<div className="textfile-close">
				<img src={Back} alt="back" onClick={close} />
			</div>
			{text.replaceAll(fontSizeDownString, "")}
		</div>
	)
}
