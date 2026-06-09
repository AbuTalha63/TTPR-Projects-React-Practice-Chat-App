// import {useState} from 'react';
// import {Message} from './components/Message';
import './App.css';

const App = () => {
	//
	// Business logic
	//



	const messages = [
		"Cambodia",
		"Pakistan",
		"Nepal",
		"USA",
		"Test 123",
	];

	return <>

		<h1>Chat room Project</h1>
		<p>Hello world</p>
		<p>This is a test message</p>
		{
			messages.map(
				(text) => <p>
					{text}
				</p>
			)
		}
	</>;
}

export default App;