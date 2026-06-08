//var totalPrice   = 0,
//values       = [];

var totalPriceG = 0;
var totalPrice2G = 0;
var totalPriceDiscountG = 0;
var cleaningCharge = 250;

jQuery(document).ready(function ($) {
	$("#form_calc").change(function () {
		var totalPrice = 0,
			netAmount = 0,
			values = [];

		$("input[type=checkbox], input[type=radio]").each(function () {
			if ($(this).is(":checked")) {
				values.push($(this).val());
				totalPrice += parseInt($(this).val());
				totalPriceG = totalPrice;
				discountPrice = parseInt($("#discount-price-e-h").val());
				netAmount = totalPrice - discountPrice + cleaningCharge;
				console.log(totalPriceG, totalPrice, discountPrice, netAmount);
			}
		});

		$("#price span").text(totalPrice);
		$("#gtprice span").text(netAmount);
	});
});

jQuery(document).ready(function ($) {
	$("#optional-addon-container").change(function () {
		var totalPrice2 = 0,
			values2 = [];

		$("input[type=checkbox]").each(function () {
			if ($(this).is(":checked")) {
				values2.push($(this).val());
				totalPrice2 += parseInt($(this).val());
				totalPrice2G = totalPrice2;
			}
		});

		$("#price2 span").text(totalPrice2);
	});
});
