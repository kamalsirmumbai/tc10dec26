import { useState, useRef } from "react";
import { ToastContainer , toast } from "react-toastify";

function TemperatureConverter()
{
	const rTemp = useRef();

	const [temp, setTemp] = useState("");
	const [msg, setMsg] = useState("");

	const hTemp = (event) => { setTemp(event.target.value); }

	const convert = (event) => {
		event.preventDefault();

		if (temp === "")
		{
			toast.error("please enter temp");
			setMsg("");
			rTemp.current.focus();
			return;
		}

		let t = parseFloat(temp);
		let action = event.nativeEvent.submitter.value;

		let res = 0.0;
		let ans = "";
		if (action === "Cel 2 Fah")
		{
			res = (t * 1.8) + 32;
			ans = t + " cel = " + res.toFixed(2) + " fah";
			setMsg(ans);
		}
		else if (action === "Fah 2 Cel")
		{
			res = (t - 32 ) / 1.8;
			ans = t + " fah = " + res.toFixed(2) + " cel";
			setMsg(ans);
		}
	}
	
	return(
	<>
		<h1> Temperature Converter </h1>
		<ToastContainer/>
		<div className="fc">
		<form onSubmit={ convert }>	
			<input type="number"
				step="0.01"
				placeholder="Enter Temperature"
				ref={ rTemp}
				onChange = { hTemp }
			/>
			<br/><br/>
			<input type="submit"
				value="Cel 2 Fah"
				className="btn"
			/>
			<input type="submit"
				value="Fah 2 Cel"
				className="btn"
			/>
		</form>
		</div>
			<h2> { msg } </h2>
	</>
	);
}
export default TemperatureConverter;


