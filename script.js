var zero_hp = {};
ImageData.fromBase64(function(i) {
		zero_hp.img = i
	},
	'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'
);

var zero_scop_hp = {};
ImageData.fromBase64(function(i) {
		zero_scop_hp.img = i
	},
	'iVBORw0KGgoAAAANSUhEUgAAAAwAAAAOCAYAAAAbvf3sAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAF4SURBVChTdZG9L0NRGMaPfl3c1tXvan1Vq5Emba7bUFejbkPQKEmlm42FhNUosQiTxGIQEiwGg0knSYeqBH+AXewsdPI45za3ba4afnnP+zznOW/yHuJxOeD3ueFzO1W0XtNYZZp2Js2X+/y+lpc0n2n1CXpD09iZPaT5JJ8dRT4rUlhtYoGh6Q2fpKRh6CnMBPF6w+O7bMH9STeU8XDdI8tzMvQ8XnhwfehHj5tH8diEvU0bcrMTqkcUWcQ0RZElWiVkJkVUHzhIUQH9AS92NwZROecQGgioPkmNxZFK0lAyrpLLxPDzZIbRaEBCjGK9EMHbXTsEG6/6RIqPoJnFTBjVigWEELVfmQ/hs8TBYjGr/Z9AOhmpTTC0qf3qUhDvxQ460dg6wPigLwb9tcDOWi9ervj/JzBujxw42DIhERtC+UzA/rYdVr5TF4g2AvPpMJ4vOXzRfyidCvC5rAh4PbUAW2cr5EQMXXQzRoMBTruAKbpJRZbwC39KEYq1Wa2+AAAAAElFTkSuQmCC'
);




function find(img) {
	if (!img) img = a1lib.bindfullrs();
	if (!img) return null;

	var VoragoImg = a1lib.findsubimg(img, zero_hp.img);
	if (VoragoImg.length != 0) {
		return true;
	}
	
	var ScopImg = a1lib.findsubimg(img, zero_scop_hp.img);
	if (ScopImg.length != 0) {
		return true;
	}
	return false;
} 
function getColor(value) {
	var hue = (value * 1.2).toString(10);
	return "hsl(" + hue + ",75%,50%)";
}
function sanitisePercentage(i){
    return Math.min(100,Math.max(0,i));   
}
var running = false;

var beamTimer = new _timer(function(time) {
	var secs_left = (Math.floor(time / 600) * 0.6 ).toFixed(1);
	$("#beam_timer").html(secs_left + "s");
	
	var percent = sanitisePercentage(secs_left / 246 * 1000);
	
	$("#beamBar").width(percent + "%");
	$("#beamBar").css('background-color', getColor(percent));
	if (time <= 0) {
		beamTimer.stop();
		running = false;
	}
});


//01:38:24 0 hp
//01:38:48 tag
//40 ticks
function start() {
	if (window.alt1) {
		setInterval(function(time) {
			if (!running && find()) {
				running = true;
				beamTimer.reset(246);
				beamTimer.start(10);
			}
		}, 100);
	} else {
		$("#telosMenu").html('<a href="alt1://addapp/http://holycoil.nl/alt1/EDcgest/appconfig.json">Click here to add this app</a>'); 
	}
}