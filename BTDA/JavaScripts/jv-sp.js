$(document).ready(function(){
	$('#under').click(function(){
		$('.title-tabs').animate(
			{width: 'toggle'}, 600);
		$('#under').toggleClass('opened')
		});
	
	$('.title-tabs button').click(function(){
    const tabId = $(this).data('tab'); 
    // Xử lý nút active
    $(this).addClass('active').siblings().removeClass('active');
    // Reset các tab cũ
    $('.tab').removeClass('magic').hide();
    // Hiện tab mới
    const $newTab = $('#' + tabId);
    $newTab.show().addClass('magic');

    const $products = $newTab.find('.mat-hang'); 
    $products.hide();
	$products.each(function(index) {
         setTimeout(() => {$(this).show(); 
         setTimeout(() => {$(this).addClass('hien-len');}, 150)}, 200 * index)});
		
	var tab = $(this).data('tab');
		if(tab == 'BD' || tab == 'MH' || tab == 'GS') 
		{
			$('.footer').addClass('after');
		}
	})

})