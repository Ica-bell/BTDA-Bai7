$(document).ready(function(){
	$('#bd-button').click(function(){
        $('#bd-box').slideToggle(700)
	});
	
	$('#mh-button').click(function(){
		$('#mh-box').slideToggle(700)
	});
	
	$('#st-button').click(function(){
		$('#st-box').slideToggle(700)
	});
	
	$('.green').click(function(){
		$('.uu').toggleClass('hien-xanh');
		$('.green').toggleClass('hien-xanh-la')
	});
	
	$('.red').click(function(){
		$('.nh').toggleClass('hien-do');
		$('.red').toggleClass('hien-do-lom')
	})
})