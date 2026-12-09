const preventDefault =
	<E extends Event>(fn: (e: E) => void) =>
	(event: E) => {
		event.preventDefault();
		fn(event);
	};

export default preventDefault;
