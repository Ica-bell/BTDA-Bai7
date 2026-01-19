$(document).ready(function(){
	$('.trans').click(function(e){
		e.preventDefault();
		const targetId = $(this).data('tab');
		$('.tab').hide();
		$('#' + targetId).fadeIn(600)
	});
	
	$('#pass-register, #pass-submit').on('keyup', function() {
    var pass1 = $('#pass-register').val();
    var pass2 = $('#pass-submit').val();


		if(pass2 != '') 
		{
			if(pass1 == pass2) 
			{
				$('#pass-submit').css('border', '3px solid green');
			} 
			else 
			{
				$('#pass-submit').css('border', '3px solid red');
			}
		}
      });
	
	$('#new, #again-pass').on('keyup', function() {
    var pass1 = $('#new').val();
    var pass2 = $('#again-pass').val();


		if(pass2 != '') 
		{
			if(pass1 == pass2) 
			{
				$('#again-pass').css('border', '3px solid green');
			} 
			else 
			{
				$('#again-pass').css('border', '3px solid red');
			}
		}
	});
	
})