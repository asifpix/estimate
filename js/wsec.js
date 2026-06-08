//<script>

var depoitamountg = 0;

var PtotalPriceG = 0;

var next2Flag = 1;

var byoAlcoholFlag = 0;

var teaAndCoffeeFlag = 0;

var addMixologistYFlag = 0;

var oneOrTwoCuisineFlag = 0;

var homeOrPremiumFineDiningFlag = 0;

var typeOfVenueHire = "";

var customMenuPricev = 0;

var customBarTabPricev = 0;

var promocodeV = "weekend4weekday";

var sundaySurchargeForFoodFlag = 0;

var NetPrice = 0;

//</script>

function promocodeDiscountedPriceF() {
	if (document.getElementById("promocode-price").value == promocodeV) {
		$("#promocode-success").show();

		$("#promocode-incorrect").hide();

		totalPriceDiscountG = totalPriceG - 1250;

		$("#price span").text(totalPriceDiscountG);

		document.getElementById("total-price-e-h").value = totalPriceDiscountG;

		document.getElementById("promocode-total-price-h").value = promocodeV;

		promoDiscountedPaymentPlanF();
	}

	if (document.getElementById("promocode-price").value != promocodeV) {
		$("#promocode-incorrect").show();
		$("#promocode-success").hide();

		$("#price span").text(totalPrice);

		document.getElementById("total-price-e-h").value = totalPriceG;

		document.getElementById("promocode-total-price-h").value = "None";

		incorrectPromoDiscountedPaymentPlanF();
	}

	if (document.getElementById("promocode-price").value == "none") {
		$("#promocode-incorrect").show();
		$("#promocode-success").hide();

		$("#price span").text(totalPrice);

		document.getElementById("total-price-e-h").value = totalPriceG;

		document.getElementById("promocode-total-price-h").value = "None";

		incorrectPromoDiscountedPaymentPlanF();
	}
}

function customMenuPriceF() {
	customMenuPricev = document.getElementById("custom-menu-price").value;

	document.getElementById("adults").value = "";
	document.getElementById("children").value = "";
}

//<script>

function byoAlcoholYPrice() {
	if (total_guest_G < 40) {
		document.getElementById("byo-alcohol-y").value = "950";

		document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
		document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
		document.getElementById("byo-alcohol-yn-h").value = "Yes";
		document.getElementById("byo-alcohol-yn-price-h").value = "950";
	}

	if (total_guest_G >= 40) {
		document.getElementById("byo-alcohol-y").value = "950";

		document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
		document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
		document.getElementById("byo-alcohol-yn-h").value = "Yes";
		document.getElementById("byo-alcohol-yn-price-h").value = "950";
	}

	if (40 <= total_guest_G && total_guest_G <= 80) {
		document.getElementById("byo-alcohol-y").value = "950";

		document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
		document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
		document.getElementById("byo-alcohol-yn-h").value = "Yes";
		document.getElementById("byo-alcohol-yn-price-h").value = "950";
	}

	if (total_guest_G > 80) {
		document.getElementById("byo-alcohol-y").value = "950";

		document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
		document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
		document.getElementById("byo-alcohol-yn-h").value = "Yes";
		document.getElementById("byo-alcohol-yn-price-h").value = "950";
	}
}
function addMixologistYPrice() {
	if (total_guest_G < 40) {
		document.getElementById("add-mixologist-y").value = "500";

		document.getElementById("st-add-mixologist-lbl").innerHTML = "Yes";
		document.getElementById("st-add-mixologist-price").innerHTML = "$500";
		document.getElementById("add-mixologist-yn-h").value = "Yes";
		document.getElementById("add-mixologist-yn-price-h").value = "500";
	}

	if (total_guest_G >= 40) {
		document.getElementById("add-mixologist-y").value = "500";
		document.getElementById("st-add-mixologist-lbl").innerHTML = "Yes";
		document.getElementById("st-add-mixologist-price").innerHTML = "$ 500";
		document.getElementById("add-mixologist-yn-h").value = "Yes";
		document.getElementById("add-mixologist-yn-price-h").value = "500";
	}
}

//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "full-wedding") {
			$("#ceremony-only-container").hide();
			$("#ceremony-reception-container").show();
			// $("#reception-type-container").show();
			$("#cocktail-hour-container").show();

			document.getElementById("venue-price-h").value =
				"$" + document.getElementById("full-wedding").value;
			document.getElementById("st-full-wedding-ro-id").innerHTML =
				"$" + document.getElementById("full-wedding").value;
			//document.getElementById("st-full-wedding-ro-id-da").innerHTML = "$"+document.getElementById("full-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da").innerHTML =
				"$" + "3500";
			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("full-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML =
				"$" + "3500";
			//document.getElementById("deposit-price-h").value = "$"+document.getElementById("full-wedding").value;
			document.getElementById("deposit-price-h").value = "$" + "3500";
			document.getElementById("venue-type-h").value = "Full Wedding";
			//depoitamountg = document.getElementById("full-wedding").value;
			depoitamountg = 3500;
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				"Full Wedding";
			typeOfVenueHire = "Full Wedding";
			//document.getElementById("venue-type-h").value = "Full Wedding";

			$("input[type=radio][name=ceremony-only-venue-hire-2]").prop(
				"checked",
				false,
			);

			$("input[type=radio][name=ceremony-reception-venue-hire]").prop(
				"checked",
				false,
			);
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "micro-wedding") {
			$("#ceremony-only-container").hide();
			$("#ceremony-reception-container").show();
			// $("#reception-type-container").show();
			$("#cocktail-hour-container").show();

			document.getElementById("venue-price-h").value =
				"$" + document.getElementById("micro-wedding").value;
			document.getElementById("st-full-wedding-ro-id").innerHTML =
				"$" + document.getElementById("micro-wedding").value;
			//document.getElementById("st-full-wedding-ro-id-da").innerHTML = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da").innerHTML =
				"$" + "3500";
			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML =
				"$" + "3500";
			//depoitamountg = document.getElementById("micro-wedding").value;
			depoitamountg = 3500;
			//document.getElementById("deposit-price-h").value = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("deposit-price-h").value = "$" + "3500";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				"Micro Wedding";

			document.getElementById("venue-type-h").value = "Micro Wedding";

			typeOfVenueHire = "Micro Wedding";

			$("input[type=radio][name=ceremony-only-venue-hire-2]").prop(
				"checked",
				false,
			);
			$("input[type=radio][name=ceremony-reception-venue-hire]").prop(
				"checked",
				false,
			);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*     
                
            let upto = 3400;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === 3500) {
                clearInterval(counts);
            }
           } 
           
            */
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "elopement") {
			$("#ceremony-reception-container").hide();
			$("#ceremony-only-container").show();
			// $("#reception-type-container").show();
			$("#cocktail-hour-container").show();

			document.getElementById("venue-price-h").value =
				"$" + document.getElementById("elopement").value;
			document.getElementById("st-full-wedding-ro-id").innerHTML =
				"$" + document.getElementById("elopement").value;
			//document.getElementById("st-full-wedding-ro-id-da").innerHTML = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da").innerHTML =
				"$" + "3500";
			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML =
				"$" + "3500";
			//depoitamountg = document.getElementById("micro-wedding").value;
			depoitamountg = 3500;
			//document.getElementById("deposit-price-h").value = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("deposit-price-h").value = "$" + "3500";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				"Elopement";

			document.getElementById("venue-type-h").value = "Elopement";

			typeOfVenueHire = "Elopement";

			$("input[type=radio][name=ceremony-reception-venue-hire]").prop(
				"checked",
				false,
			);
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "full-wedding-2") {
			$("#ceremony-only-container-wknd").hide();
			$("#ceremony-reception-container-wknd").show();
			$("#cocktail-hour-container").show();
			// $("#reception-type-container").show();

			document.getElementById("venue-price-h").value =
				"$" + document.getElementById("full-wedding-2").value;
			document.getElementById("st-full-wedding-ro-id").innerHTML =
				"$" + document.getElementById("full-wedding-2").value;
			//document.getElementById("st-full-wedding-ro-id-da").innerHTML = "$"+document.getElementById("full-wedding-2").value;
			document.getElementById("st-full-wedding-ro-id-da").innerHTML =
				"$" + "3500";
			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("full-wedding-2").value;
			document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML =
				"$" + "3500";
			//document.getElementById("deposit-price-h").value = "$"+document.getElementById("full-wedding-2").value;
			document.getElementById("deposit-price-h").value = "$" + "3500";
			document.getElementById("venue-type-h").value = "Full Wedding";
			//depoitamountg = document.getElementById("full-wedding-2").value;
			depoitamountg = 3500;
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				"Full Wedding";
			//document.getElementById("venue-type-h").value = "Full Wedding";

			typeOfVenueHire = "Full Wedding";

			$("input[type=radio][name=ceremony-only-venue-hire-2-wknd]").prop(
				"checked",
				false,
			);

			$("input[type=radio][name=ceremony-reception-venue-hire-wknd]").prop(
				"checked",
				false,
			);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*
                
        let upto = 3400;
        let counts = setInterval(updated, 0);

        function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === 3500) {
                clearInterval(counts);
            }
        }               
               
         */
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "micro-wedding-2") {
			$("#ceremony-only-container-wknd").hide();
			$("#ceremony-reception-container-wknd").show();
			$("#reception-type-container").show();

			document.getElementById("venue-price-h").value =
				"$" + document.getElementById("micro-wedding-2").value;
			document.getElementById("st-full-wedding-ro-id").innerHTML =
				"$" + document.getElementById("micro-wedding-2").value;
			//document.getElementById("st-full-wedding-ro-id-da").innerHTML = "$"+document.getElementById("micro-wedding-2").value;
			document.getElementById("st-full-wedding-ro-id-da").innerHTML =
				"$" + "3500";
			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("micro-wedding-2").value;
			document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML =
				"$" + "3500";
			//depoitamountg = document.getElementById("micro-wedding-2").value;
			depoitamountg = 3500;
			//document.getElementById("deposit-price-h").value = "$"+document.getElementById("micro-wedding-2").value;
			document.getElementById("deposit-price-h").value = "$" + "3500";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				"Micro Wedding";

			document.getElementById("venue-type-h").value = "Micro Wedding";

			typeOfVenueHire = "Micro Wedding";

			$("input[type=radio][name=ceremony-only-venue-hire-2-wknd]").prop(
				"checked",
				false,
			);
			$("input[type=radio][name=ceremony-reception-venue-hire-wknd]").prop(
				"checked",
				false,
			);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*     
                
            let upto = 3400;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === 3500) {
                clearInterval(counts);
            }
           } 
           
            */
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "elopement-2") {
			$("#ceremony-reception-container-wknd").hide();
			$("#ceremony-only-container-wknd").show();
			$("#reception-type-container").show();

			document.getElementById("venue-price-h").value =
				"$" + document.getElementById("elopement-2").value;
			document.getElementById("st-full-wedding-ro-id").innerHTML =
				"$" + document.getElementById("elopement-2").value;
			//document.getElementById("st-full-wedding-ro-id-da").innerHTML = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da").innerHTML =
				"$" + "3500";
			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML =
				"$" + "3500";
			//depoitamountg = document.getElementById("micro-wedding").value;
			depoitamountg = 3500;
			//document.getElementById("deposit-price-h").value = "$"+document.getElementById("micro-wedding").value;
			document.getElementById("deposit-price-h").value = "$" + "3500";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				"Elopement";

			document.getElementById("venue-type-h").value = "Elopement";

			typeOfVenueHire = "Elopement";

			$("input[type=radio][name=ceremony-reception-venue-hire-wknd]").prop(
				"checked",
				false,
			);
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

/////////////////////

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "ceremony-only-venue-hire") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Ceremony Only)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Ceremony Only)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "reception-only-venue-hire-only-reception") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Reception Only)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Reception Only)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "reception-only-venue-hire") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Ceremony & Reception)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Ceremony & Reception)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "ceremony-only-venue-hire-2") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Ceremony Only)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Ceremony Only)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

////////////////

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "ceremony-only-venue-hire-wknd") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Ceremony Only)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Ceremony Only)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "reception-only-venue-hire-only-reception-wknd") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Reception Only)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Reception Only)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "reception-only-venue-hire-wknd") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Ceremony & Reception)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Ceremony & Reception)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "ceremony-only-venue-hire-2-wknd") {
			document.getElementById("st-full-wedding-ro-id-lbl").innerHTML =
				typeOfVenueHire + " (Ceremony Only)";

			document.getElementById("venue-type-h").value =
				typeOfVenueHire + " (Ceremony Only)";
		} else {
			//$('#reception-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "buffet") {
			$("input[type=radio][name=one-or-two-cuisine-buffet]").prop(
				"checked",
				false,
			);
			$(
				"input[type=radio][name=house-fine-dining-or-premium-fine-dining]",
			).prop("checked", false);
			$("#one-or-two-cuisine-buffet-container").hide();
			$("#house-fine-dining-or-premium-fine-dining-container").hide();
			$("#cocktail-hour-container").show();
			$("#guest-container").show();
			$("#optional-addon-container").show();
			$("#custom-menu-price-container").hide();

			oneOrTwoCuisineFlag = 1;
			homeOrPremiumFineDiningFlag = 0;

			//document.getElementById("st-full-wedding-ro-id").innerHTML = document.getElementById("buffet").value;

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-reception-type-lbl").innerHTML = "Buffet";
			document.getElementById("reception-type-h").value = "Buffet";

			//document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			document.getElementById("feasting").value = 0;
			document.getElementById("fine-dining").value = 0;
			document.getElementById("canape-price").innerHTML = "-";
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "one-cuisine-buffet") {
			$("input[type=radio][name=buffet]").prop("checked", true);

			// $("#cocktail-hour-container").show();
			$("#guest-container").show();

			oneOrTwoCuisineFlag = 1;

			//document.getElementById("st-full-wedding-ro-id").innerHTML = document.getElementById("buffet").value;

			document.getElementById("st-reception-type-lbl").innerHTML =
				"1 Cuisine Buffet";
			document.getElementById("reception-type-h").value = "1 Cuisine Buffet";

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			document.getElementById("feasting").value = 0;
			document.getElementById("fine-dining").value = 0;
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "two-cuisine-buffet") {
			$("input[type=radio][name=buffet]").prop("checked", true);

			// $("#cocktail-hour-container").show();
			$("#guest-container").show();

			oneOrTwoCuisineFlag = 2;

			//document.getElementById("st-full-wedding-ro-id").innerHTML = document.getElementById("buffet").value;

			document.getElementById("st-reception-type-lbl").innerHTML =
				"2 Cuisines Buffet";
			document.getElementById("reception-type-h").value = "2 Cuisines Buffet";

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			document.getElementById("feasting").value = 0;
			document.getElementById("fine-dining").value = 0;
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "canapes") {
			$("input[type=radio][name=one-or-two-cuisine-buffet]").prop(
				"checked",
				false,
			);
			$(
				"input[type=radio][name=house-fine-dining-or-premium-fine-dining]",
			).prop("checked", false);
			$("#cocktail-hour-container").show();
			$("#guest-container").show();
			$("#optional-addon-container").show();
			$("#one-or-two-cuisine-buffet-container").hide();
			$("#house-fine-dining-or-premium-fine-dining-container").hide();

			$("#custom-menu-price-container").hide();

			oneOrTwoCuisineFlag = 0;
			homeOrPremiumFineDiningFlag = 0;

			//document.getElementById("st-full-wedding-ro-id").innerHTML = document.getElementById("canapes").value;

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-reception-type-lbl").innerHTML = "Canapes";
			document.getElementById("reception-type-h").value = "Canapes";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 600;
			const canapesPrice = 600;
			document.getElementById("feasting").value = 0;
			document.getElementById("fine-dining").value = 0;
			document.getElementById("canape-price").innerHTML = "$" + canapesPrice;
			document.getElementById("canapes-price-h").value = canapesPrice;
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "feasting") {
			$("input[type=radio][name=one-or-two-cuisine-buffet]").prop(
				"checked",
				false,
			);
			$(
				"input[type=radio][name=house-fine-dining-or-premium-fine-dining]",
			).prop("checked", false);
			$("#cocktail-hour-container").show();
			$("#guest-container").show();
			$("#optional-addon-container").show();
			$("#one-or-two-cuisine-buffet-container").hide();
			$("#house-fine-dining-or-premium-fine-dining-container").hide();
			$("#custom-menu-price-container").hide();

			oneOrTwoCuisineFlag = 0;
			homeOrPremiumFineDiningFlag = 0;

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-reception-type-lbl").innerHTML =
				"Shared Dining";
			document.getElementById("reception-type-h").value = "Shared Dining";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			//document.getElementById("feasting").value = 0;
			document.getElementById("fine-dining").value = 0;
			document.getElementById("canape-price").innerHTML = "-";
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "fine-dining") {
			$("input[type=radio][name=one-or-two-cuisine-buffet]").prop(
				"checked",
				false,
			);
			$(
				"input[type=radio][name=house-fine-dining-or-premium-fine-dining]",
			).prop("checked", false);
			$("#cocktail-hour-container").show();
			$("#guest-container").show();
			$("#optional-addon-container").show();
			$("#house-fine-dining-or-premium-fine-dining-container").show();
			$("#one-or-two-cuisine-buffet-container").hide();
			$("#custom-menu-price-container").hide();

			oneOrTwoCuisineFlag = 0;
			homeOrPremiumFineDiningFlag = 0;

			//document.getElementById("st-full-wedding-ro-id").innerHTML = document.getElementById("fine-dining").value;

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-reception-type-lbl").innerHTML =
				"Fine Dining";
			document.getElementById("reception-type-h").value = "Fine Dining";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			document.getElementById("feasting").value = 0;
			document.getElementById("canape-price").innerHTML = "-";
			//document.getElementById("fine-dining").value = 0;
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "house-fine-dining") {
			$("input[type=radio][name=fine-dining]").prop("checked", true);

			// $("#cocktail-hour-container").show();
			$("#guest-container").show();

			homeOrPremiumFineDiningFlag = 1;

			document.getElementById("st-reception-type-lbl").innerHTML =
				"House Fine Dining";
			document.getElementById("reception-type-h").value = "House Fine Dining";

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			document.getElementById("feasting").value = 0;
			document.getElementById("fine-dining").value = 0;
			document.getElementById("canape-price").innerHTML = "-";
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "premium-fine-dining") {
			$("input[type=radio][name=fine-dining]").prop("checked", true);

			// $("#cocktail-hour-container").show();
			$("#guest-container").show();

			homeOrPremiumFineDiningFlag = 2;

			document.getElementById("st-reception-type-lbl").innerHTML =
				"Premium Fine Dining";
			document.getElementById("reception-type-h").value = "Premium Fine Dining";

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			document.getElementById("feasting").value = 0;
			document.getElementById("fine-dining").value = 0;
			document.getElementById("canape-price").innerHTML = "-";
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "custom-menu") {
			$("input[type=radio][name=one-or-two-cuisine-buffet]").prop(
				"checked",
				false,
			);
			$(
				"input[type=radio][name=house-fine-dining-or-premium-fine-dining]",
			).prop("checked", false);
			$("#cocktail-hour-container").show();
			$("#guest-container").show();
			$("#optional-addon-container").show();
			$("#one-or-two-cuisine-buffet-container").hide();
			$("#house-fine-dining-or-premium-fine-dining-container").hide();
			$("#custom-menu-price-container").show();

			oneOrTwoCuisineFlag = 0;
			homeOrPremiumFineDiningFlag = 0;

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-reception-type-lbl").innerHTML =
				"Custom Menu";
			document.getElementById("reception-type-h").value = "Custom Menu";

			document.getElementById("buffet").value = 0;
			document.getElementById("canapes").value = 0;
			document.getElementById("feasting").value = 0;
			document.getElementById("canape-price").innerHTML = "-";
			//document.getElementById("fine-dining").value = 0;
		} else {
			//$('#guest-container').hide();
		}
	});
});
//</script>

//<script>
// Cocktail Hour Handlers
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "artisan-cheese-platters") {
			// $("#guest-container").show();
			// $("#optional-addon-container").show();
			$("#reception-type-container").show();

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-cocktail-hour-lbl").innerHTML =
				"Artisan Cheese Platters";
			document.getElementById("cocktail-hour-h").value =
				"Artisan Cheese Platters";

			document.getElementById("artisan-cheese-platters").value = 0;
			document.getElementById("laneway-style-grazing").value = 0;
			document.getElementById("event-style-grazing").value = 0;
			document.getElementById("cocktail-canapes").value = 0;

			totalGuestf();
		}
	});
});

$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "laneway-style-grazing") {
			// $("#guest-container").show();
			// $("#optional-addon-container").show();
			$("#reception-type-container").show();

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-cocktail-hour-lbl").innerHTML =
				"Laneway Style Grazing";
			document.getElementById("cocktail-hour-h").value =
				"Laneway Style Grazing";

			document.getElementById("artisan-cheese-platters").value = 0;
			document.getElementById("laneway-style-grazing").value = 0;
			document.getElementById("event-style-grazing").value = 0;
			document.getElementById("cocktail-canapes").value = 0;

			totalGuestf();
		}
	});
});

$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "event-style-grazing") {
			// $("#guest-container").show();
			// $("#optional-addon-container").show();
			$("#reception-type-container").show();

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-cocktail-hour-lbl").innerHTML =
				"Event Style Grazing";
			document.getElementById("cocktail-hour-h").value = "Event Style Grazing";

			document.getElementById("artisan-cheese-platters").value = 0;
			document.getElementById("laneway-style-grazing").value = 0;
			document.getElementById("event-style-grazing").value = 0;
			document.getElementById("cocktail-canapes").value = 0;

			totalGuestf();
		}
	});
});

$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "cocktail-canapes") {
			// $("#guest-container").show();
			// $("#optional-addon-container").show();
			$("#reception-type-container").show();

			document.getElementById("adults").value = "";
			document.getElementById("children").value = "";

			document.getElementById("st-cocktail-hour-lbl").innerHTML =
				"Canapes (3 per person)";
			document.getElementById("cocktail-hour-h").value =
				"Canapes (3 per person)";

			document.getElementById("artisan-cheese-platters").value = 0;
			document.getElementById("laneway-style-grazing").value = 0;
			document.getElementById("event-style-grazing").value = 0;
			document.getElementById("cocktail-canapes").value = 0;

			totalGuestf();
		}
	});
});

var oscheckboxText = "";
$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "byo-alcohol") {
			oscheckboxText += "byo-alcohol,";
			//document.getElementById("st-optional-services-lbl").innerHTML = oscheckboxText;
			document.getElementById("optional-addon-h").value = oscheckboxText;

			$("#byo-alcohol-container").show();

			$("#o-ao-none").prop("checked", false);
		} else {
			//$('#videography-services-container').hide();
		}
	});
});

var oscheckboxText = "";
var mc_oscheckboxText = "";
var photobooth_oscheckboxText = "";
var house_celebrant_oscheckboxText = "";
var teaser_oscheckboxText = "";
var champagne_tower_oscheckboxText = "";
var wedding_rehearsal_oscheckboxText = "";
var tea_and_coffeel_oscheckboxText = "";

function seltdAdOchoices() {
	oscheckboxText =
		mc_oscheckboxText +
		photobooth_oscheckboxText +
		house_celebrant_oscheckboxText +
		teaser_oscheckboxText +
		champagne_tower_oscheckboxText +
		wedding_rehearsal_oscheckboxText +
		tea_and_coffeel_oscheckboxText;

	//document.getElementById("st-optional-services-lbl").innerHTML = oscheckboxText;
	document.getElementById("optional-addon-h").value = oscheckboxText;
}

$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "o-ao-none") {
			oscheckboxText = "";
			mc_oscheckboxText = "";
			photobooth_oscheckboxText = "";
			house_celebrant_oscheckboxText = "";
			teaser_oscheckboxText = "";
			champagne_tower_oscheckboxText = "";
			wedding_rehearsal_oscheckboxText = "";
			tea_and_coffeel_oscheckboxText = "";

			//document.getElementById("st-optional-services-lbl").innerHTML = "None";
			document.getElementById("optional-addon-h").value = "None";

			$("#byo-alcohol-container").show();

			$("#mc").prop("checked", false);
			$("#photobooth").prop("checked", false);
			$("#house-celebrant").prop("checked", false);
			$("#teaser").prop("checked", false);
			$("#champagne-tower").prop("checked", false);
			$("#wedding-rehearsal").prop("checked", false);
			$("#tea-and-coffee").prop("checked", false);
			$("#3d-styling-tool").prop("checked", false);
			$("#audio-guest-book").prop("checked", false);

			$("#os-photobooth-price-h").val("-");
			$("#os-champagne-tower-price-h").val("-");
			$("#os-wedding-rehearsal-price-h").val("-");
			$("#os-tea-and-coffee-price-h").val("-");
			$("#os-3d-styling-tool-price-h").val("-");
			$("#os-audio-guest-book-price-h").val("-");

			$("#st-os-photobooth-price").html("-");
			$("#st-os-champagne-tower-price").html("-");
			$("#st-os-wedding-rehearsal-price").html("-");
			$("#st-os-tea-and-coffee-price").html("-");
			$("#st-os-3d-styling-tool-price").html("-");
			$("#st-os-audio-guest-book-price").html("-");

			oscheckboxText = " ";
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "mc") {
			//  $('#mc').click(function() {
			if ($(this).is(":checked")) {
				mc_oscheckboxText =
					"MC: $" + document.getElementById("mc").value + ", ";
				seltdAdOchoices();
				document.getElementById("st-os-mc-price").innerHTML =
					"$" + document.getElementById("mc").value;
				document.getElementById("os-mc-price-h").value =
					"$" + document.getElementById("mc").value;
			} else {
				mc_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-mc-price").innerHTML = "-";
				document.getElementById("os-mc-price-h").value = "-";
			}

			// });

			$("#byo-alcohol-container").show();

			$("#o-ao-none").prop("checked", false);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			///

			/*
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
           
            */

			///
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "photobooth") {
			//  $('#photobooth').click(function() {
			if ($(this).is(":checked")) {
				photobooth_oscheckboxText =
					"Photobooth: $" + document.getElementById("photobooth").value + ", ";
				seltdAdOchoices();
				document.getElementById("st-os-photobooth-price").innerHTML =
					"$" + document.getElementById("photobooth").value;
				document.getElementById("os-photobooth-price-h").value =
					"$" + document.getElementById("photobooth").value;
			} else {
				photobooth_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-photobooth-price").innerHTML = "-";
				document.getElementById("os-photobooth-price-h").value = "-";
			}

			// });

			$("#byo-alcohol-container").show();

			$("#o-ao-none").prop("checked", false);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*                                       ///
             let upto = 3000;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
           */

			//PtotalPriceG = totalPriceG;

			///
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "house-celebrant") {
			//$('#house-celebrant').click(function() {
			if ($(this).is(":checked")) {
				house_celebrant_oscheckboxText =
					"House Celebrant: $" +
					document.getElementById("house-celebrant").value +
					", ";
				seltdAdOchoices();
				document.getElementById("st-os-house-celebrant-price").innerHTML =
					"$" + document.getElementById("house-celebrant").value;
				document.getElementById("os-house-celebrant-price-h").value =
					"$" + document.getElementById("house-celebrant").value;
			} else {
				house_celebrant_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-house-celebrant-price").innerHTML = "-";
				document.getElementById("os-house-celebrant-price-h").value = "-";
			}

			//});

			$("#byo-alcohol-container").show();

			$("#o-ao-none").prop("checked", false);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*                                       ///
             let upto = 3000;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
           */

			//PtotalPriceG = totalPriceG;

			///
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "teaser") {
			// $('#teaser').click(function() {
			if ($(this).is(":checked")) {
				teaser_oscheckboxText =
					"Teaser: $" + document.getElementById("teaser").value + ", ";
				seltdAdOchoices();
				document.getElementById("st-os-teaser-price").innerHTML =
					"$" + document.getElementById("teaser").value;
				document.getElementById("os-teaser-price-h").value =
					"$" + document.getElementById("teaser").value;
			} else {
				teaser_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-teaser-price").innerHTML = "-";
				document.getElementById("os-teaser-price-h").value = "-";
			}

			//});

			$("#byo-alcohol-container").show();

			$("#o-ao-none").prop("checked", false);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*    
                                                   ///
             let upto = 3000;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           */

			//PtotalPriceG = totalPriceG;

			///
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "champagne-tower") {
			//$('#champagne-tower').click(function() {
			if ($(this).is(":checked")) {
				champagne_tower_oscheckboxText =
					"Champagne Tower: $" +
					document.getElementById("champagne-tower").value +
					", ";
				seltdAdOchoices();
				document.getElementById("st-os-champagne-tower-price").innerHTML =
					"$" + document.getElementById("champagne-tower").value;
				document.getElementById("os-champagne-tower-price-h").value =
					"$" + document.getElementById("champagne-tower").value;
			} else {
				champagne_tower_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-champagne-tower-price").innerHTML = "-";
				document.getElementById("os-champagne-tower-price-h").value = "-";
			}

			//});

			$("#byo-alcohol-container").show();
			$("#o-ao-none").prop("checked", false);
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "3d-styling-tool") {
			$("#byo-alcohol-container").show();

			if ($(this).is(":checked")) {
				champagne_tower_oscheckboxText =
					"3D Styling Tool: $" +
					document.getElementById("3d-styling-tool").value +
					", ";
				seltdAdOchoices();
				document.getElementById("st-os-3d-styling-tool-price").innerHTML =
					"$" + document.getElementById("3d-styling-tool").value;
				document.getElementById("os-3d-styling-tool-price-h").value =
					"$" + document.getElementById("3d-styling-tool").value;
			} else {
				champagne_tower_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-3d-styling-tool-price").innerHTML = "-";
				document.getElementById("os-3d-styling-tool-price-h").value = "-";
			}

			$("#byo-alcohol-container").show();
			$("#o-ao-none").prop("checked", false);
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});

$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "wedding-rehearsal") {
			//$('#wedding-rehearsal').click(function() {
			if ($(this).is(":checked")) {
				wedding_rehearsal_oscheckboxText =
					"Wedding Rehearsal: $" +
					document.getElementById("wedding-rehearsal").value +
					", ";
				seltdAdOchoices();
				document.getElementById("st-os-wedding-rehearsal-price").innerHTML =
					"$" + document.getElementById("wedding-rehearsal").value;
				document.getElementById("os-wedding-rehearsal-price-h").value =
					"$" + document.getElementById("wedding-rehearsal").value;
			} else {
				wedding_rehearsal_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-wedding-rehearsal-price").innerHTML =
					"-";
				document.getElementById("os-wedding-rehearsal-price-h").value = "-";
			}

			//});

			$("#byo-alcohol-container").show();
			$("#o-ao-none").prop("checked", false);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*
            
                                                   ///
             let upto = 3000;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           */

			//PtotalPriceG = totalPriceG;

			///
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});

$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "audio-guest-book") {
			//$('#wedding-rehearsal').click(function() {
			if ($(this).is(":checked")) {
				wedding_rehearsal_oscheckboxText =
					"Audio Guest Book: $" +
					document.getElementById("audio-guest-book").value +
					", ";
				seltdAdOchoices();
				document.getElementById("st-os-audio-guest-book-price").innerHTML =
					"$" + document.getElementById("audio-guest-book").value;
				document.getElementById("os-audio-guest-book-price-h").value =
					"$" + document.getElementById("audio-guest-book").value;
			} else {
				wedding_rehearsal_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-audio-guest-book-price").innerHTML = "-";
				document.getElementById("os-audio-guest-book-price-h").value = "-";
			}

			$("#byo-alcohol-container").show();
			$("#o-ao-none").prop("checked", false);
		}
	});
});

$(document).ready(function () {
	$('input[type="checkbox"]').click(function () {
		if ($(this).attr("id") == "tea-and-coffee") {
			//$('#tea-and-coffee').click(function() {
			if ($(this).is(":checked")) {
				tea_and_coffeel_oscheckboxText =
					"Tea and Coffee: $" + 3 * no_of_adultG + ", ";
				seltdAdOchoices();
				document.getElementById("st-os-tea-and-coffee-price").innerHTML =
					"$" + 3 * no_of_adultG;
				document.getElementById("os-tea-and-coffee-price-h").value =
					"$" + 3 * no_of_adultG;

				teaAndCoffeeFlag = 1;
			} else {
				tea_and_coffeel_oscheckboxText = "";
				seltdAdOchoices();
				document.getElementById("st-os-tea-and-coffee-price").innerHTML = "-";
				document.getElementById("os-tea-and-coffee-price-h").value = "-";

				teaAndCoffeeFlag = 2;
			}

			//});

			document.getElementById("tea-and-coffee").value = 3 * no_of_adultG;
			document.getElementById("optional-addon-teancofee-price-h").value =
				3 * no_of_adultG;

			$("#byo-alcohol-container").show();
			$("#o-ao-none").prop("checked", false);

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			/*
            
                                                   ///
             let upto = 3000;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           */

			//PtotalPriceG = totalPriceG;

			///
		} else {
			//$('#event-styling-type-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "byo-alcohol-y") {
			byoAlcoholFlag = 1;

			$("#add-mixologist-container").hide();
			$("#event-styling-type-container").show();
			$("#bar-tab-container").hide();
			$("input[type=radio][name=bar-tab]").prop("checked", false);

			document.getElementById("custom-bar-tab-price").value = "0";

			document.getElementById("st-bar-tab-lbl").innerHTML = "No";
			document.getElementById("st-bar-tab-price").innerHTML = "$0";

			document.getElementById("bar-tab-yn-h").value = "No";
			document.getElementById("bar-tab-price-h").value = "0";

			document.getElementById("btminp").innerHTML = "Price: $2000";

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			if (total_guest_G < 40) {
				document.getElementById("byo-alcohol-y").value = "950";

				document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
				document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
				document.getElementById("byo-alcohol-yn-h").value = "Yes";
				document.getElementById("byo-alcohol-yn-price-h").value = "950";

				///

				/*
             
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           }  
           
           
           
            */

				///
			}

			if (total_guest_G >= 40) {
				document.getElementById("byo-alcohol-y").value = "950";

				document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
				document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
				document.getElementById("byo-alcohol-yn-h").value = "Yes";
				document.getElementById("byo-alcohol-yn-price-h").value = "950";

				///

				/* 
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
           
            */

				///
			}

			if (40 <= total_guest_G && total_guest_G <= 80) {
				document.getElementById("byo-alcohol-y").value = "950";

				document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
				document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
				document.getElementById("byo-alcohol-yn-h").value = "Yes";
				document.getElementById("byo-alcohol-yn-price-h").value = "950";

				///

				/*
             
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
            */

				///
			}

			if (total_guest_G > 80) {
				document.getElementById("byo-alcohol-y").value = "950";

				document.getElementById("st-byo-alcohol-lbl").innerHTML = "Yes";
				document.getElementById("st-byo-alcohol-price").innerHTML = "$950";
				document.getElementById("byo-alcohol-yn-h").value = "Yes";
				document.getElementById("byo-alcohol-yn-price-h").value = "950";

				///

				/*
             
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           }  
           
           
            */

				///
			}
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "byo-alcohol-n") {
			byoAlcoholFlag = 2;

			$("#bar-tab-container").show();
			$("#event-styling-type-container").show();
			$("#add-mixologist-container").hide();

			document.getElementById("st-byo-alcohol-lbl").innerHTML = "No";
			document.getElementById("st-byo-alcohol-price").innerHTML = "-";
			document.getElementById("byo-alcohol-yn-h").value = "No";
			document.getElementById("byo-alcohol-yn-price-h").value = "0";

			$("input[type=radio][name=add-mixologist-yn]").prop("checked", false);

			document.getElementById("st-add-mixologist-lbl").innerHTML = "No";
			document.getElementById("st-add-mixologist-price").innerHTML = "0";
			document.getElementById("add-mixologist-yn-h").value = "No";
			document.getElementById("add-mixologist-yn-price-h").value = "0";
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

////Mixologist

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "add-mixologist-y") {
			$("#event-styling-type-container").show();

			addMixologistYFlag = 1;

			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			if (total_guest_G < 40) {
				document.getElementById("add-mixologist-y").value = "500";

				document.getElementById("st-add-mixologist-lbl").innerHTML = "Yes";
				document.getElementById("st-add-mixologist-price").innerHTML = "$500";
				document.getElementById("add-mixologist-yn-h").value = "Yes";
				document.getElementById("add-mixologist-yn-price-h").value = "500";

				///

				/*
                          
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
           
            */

				///
			}

			if (total_guest_G >= 40) {
				document.getElementById("add-mixologist-y").value = "500";

				document.getElementById("st-add-mixologist-lbl").innerHTML = "Yes";
				document.getElementById("st-add-mixologist-price").innerHTML = "$ 500";
				document.getElementById("add-mixologist-yn-h").value = "Yes";
				document.getElementById("add-mixologist-yn-price-h").value = "500";

				///
				/*            
                         
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           }                
       
       
            */

				///
			}
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "add-mixologist-n") {
			$("#event-styling-type-container").show();

			document.getElementById("st-add-mixologist-lbl").innerHTML = "No";
			document.getElementById("st-add-mixologist-price").innerHTML = "$0";
			document.getElementById("add-mixologist-yn-h").value = "No";
			document.getElementById("add-mixologist-yn-price-h").value = "0";
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "silk-or-faux") {
			typeOfStyleFlag = 1;
			$("#fresh-container").hide();
			$("#faux-type-container").show();
			document.getElementById("st-style-type-sof-lbl").innerHTML =
				"Silk Or Faux";
			document.getElementById("style-type-sof-h").value = "Silk Or Faux";
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "fresh") {
			typeOfStyleFlag = 2;
			$("#faux-type-container").hide();
			$("#fresh-container").show();
			document.getElementById("st-style-type-sof-lbl").innerHTML = "Fresh";
			document.getElementById("style-type-sof-h").value = "Fresh";
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "no-styling") {
			typeOfStyleFlag = 0;

			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);

			$("#faux-type-container").hide();
			$("#fresh-container").hide();
			$("#diy-styling-container").show();
			$("#videography-services-container").show();
			document.getElementById("st-style-type-sof-lbl").innerHTML =
				"DIY STYLING";
			document.getElementById("style-type-sof-h").value = "DIY STYLING";
			document.getElementById("level-of-styling-price-h").value = "600";
			document.getElementById("st-basic-styling-price").innerHTML = "$600";
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Furniture Setup and Packdown";
			document.getElementById("level-of-styling-h").value =
				"Furniture Setup and Packdown";
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "basic-styling") {
			$("#round-table-canape-table-container").show();

			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);
			//$("input[type=radio][name=level-of-styling]").prop('checked', false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Venue Hire Inclusions";
			document.getElementById("level-of-styling-h").value =
				"Venue Hire Inclusions";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("basic-styling").value;

			document.getElementById("level-of-styling-price-h").value = "0";
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "fr-basic-styling") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("input[type=radio][name=level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Venue Hire Inclusions";
			document.getElementById("level-of-styling-h").value =
				"Venue Hire Inclusions";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("fr-basic-styling").value;

			document.getElementById("level-of-styling-price-h").value = "3700";

			///

			/*             
                            
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           }                
       
          
            */

			///

			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("full-wedding").value;
			//depoitamountg = "50";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			//alert("The variable named basic-styling has value:  " + bs);

			//alert("The variable named basic-styling has value:  ");
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "moderate-styling") {
			$("#round-table-canape-table-container").show();

			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Base styling";
			document.getElementById("level-of-styling-h").value = "Base styling";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("moderate-styling").value;

			document.getElementById("level-of-styling-price-h").value = "2500";
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "fr-moderate-styling") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("input[type=radio][name=level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Base styling";
			document.getElementById("level-of-styling-h").value = "Base styling";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("fr-moderate-styling").value;

			document.getElementById("level-of-styling-price-h").value = "6500";
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "execptional-styling") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Standard styling";
			document.getElementById("level-of-styling-h").value = "Standard styling";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("execptional-styling").value;

			document.getElementById("level-of-styling-price-h").value = "4050";

			///

			/*               
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
            */

			///

			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("full-wedding").value;
			//depoitamountg = "50";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			//alert("The variable named execptional-styling has value:  ");
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "round-table-canape-table") {
			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("round-table-lbl").innerHTML = "Table Setup";
			document.getElementById("round-table-h").value = "Table Setup";
			document.getElementById("round-table-price").innerHTML =
				"$" + document.getElementById("round-table-canape-table").value;

			document.getElementById("round-table-price-h").value = "500";
		}
	});
});
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "round-table-canape-table") {
			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("round-table-lbl").innerHTML = "Round Tables";
			document.getElementById("round-table-h").value = "Round Tables";
			document.getElementById("round-table-price").innerHTML =
				"$" + document.getElementById("round-table-canape-table").value;

			document.getElementById("round-table-price-h").value = "600";
		}
	});
});
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "rect-table-canape-table") {
			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("round-table-lbl").innerHTML = "Rectangle Tables";
			document.getElementById("round-table-h").value = "Rectangle Tables";
			document.getElementById("round-table-price").innerHTML =
				"$" + document.getElementById("rect-table-canape-table").value;
			document.getElementById("round-table-price-h").value = "0";
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "fr-execptional-styling") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("input[type=radio][name=level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Standard styling";
			document.getElementById("level-of-styling-h").value = "Standard styling";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("fr-execptional-styling").value;

			document.getElementById("level-of-styling-price-h").value = "8500";

			///

			/*           
                           
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           }                
       
           
            */

			///

			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("full-wedding").value;
			//depoitamountg = "50";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			//alert("The variable named execptional-styling has value:  ");
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "luxurious-styling") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("input[type=radio][name=fr-level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Ultimate styling";
			document.getElementById("level-of-styling-h").value = "Ultimate styling";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("luxurious-styling").value;

			document.getElementById("level-of-styling-price-h").value = "6650";

			///
			/*              
                           
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
            */

			///

			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("full-wedding").value;
			//depoitamountg = "50";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			//alert("The variable named execptional-styling has value:  ");
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "fr-luxurious-styling") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("input[type=radio][name=level-of-styling]").prop("checked", false);

			$("#videography-services-container").show();
			document.getElementById("st-basic-styling-lbl").innerHTML =
				"Ultimate styling";
			document.getElementById("level-of-styling-h").value = "Ultimate styling";
			document.getElementById("st-basic-styling-price").innerHTML =
				"$" + document.getElementById("fr-luxurious-styling").value;

			document.getElementById("level-of-styling-price-h").value = "2400";

			///

			/*
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           }  
           
           
            */

			///

			//document.getElementById("st-full-wedding-ro-id-da-ftr").innerHTML = "$"+document.getElementById("full-wedding").value;
			//depoitamountg = "50";
			//alert("The variable named depoitamountg has value:  " + depoitamountg);

			//alert("The variable named execptional-styling has value:  ");
		} else {
			//$('#videography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "no-videography") {
			document.getElementById("st-videography-option-price").innerHTML =
				"$" + document.getElementById("no-videography").value;

			document.getElementById("st-videography-option-lbl").innerHTML =
				"No Videography";
			document.getElementById("videography-h").value = "No Videography";

			$("#photography-services-container").show();
		} else {
			//$('#photography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "6-hour-videography") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("#photography-services-container").show();

			document.getElementById("st-videography-option-price").innerHTML =
				"$" + document.getElementById("6-hour-videography").value;

			document.getElementById("st-videography-option-lbl").innerHTML =
				"6-Hour Videography";
			document.getElementById("videography-h").value = "6-Hour Videography";

			///
			/*
                                     
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
           
            */

			///
		} else {
			//$('#photography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "8-hour-videography") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("#photography-services-container").show();

			document.getElementById("st-videography-option-price").innerHTML =
				"$" + document.getElementById("8-hour-videography").value;

			document.getElementById("st-videography-option-lbl").innerHTML =
				"8-Hour Videography";
			document.getElementById("videography-h").value = "8-Hour Videography";

			///

			/*                   
                                     
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
            */

			///
		} else {
			//$('#photography-services-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "10-hour-videography") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("#photography-services-container").show();

			document.getElementById("st-videography-option-price").innerHTML =
				"$" + document.getElementById("10-hour-videography").value;

			document.getElementById("st-videography-option-lbl").innerHTML =
				"10-Hour Videography";
			document.getElementById("videography-h").value = "10-Hour Videography";

			///
			/*               
                                     
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
            */
			PtotalPriceG = totalPriceG;

			///
		} else {
			//$('#photography-services-container').hide();
		}
	});
});

// $(document).ready(function () {
// 	$(
// 		'input[name="videography-services"], input[name="photography-services"]',
// 	).on("change", function () {
// 		let videoVal = $('input[name="videography-services"]:checked').val();
// 		let photoVal = $('input[name="photography-services"]:checked').val();

// 		// Convert to number (important since values are strings)
// 		videoVal = parseInt(videoVal || 0);
// 		photoVal = parseInt(photoVal || 0);

// 		// Check if any selected option is NOT "no" (value 0)
// 		if (videoVal > 0 || photoVal > 0) {
// 			console.log("User selected a paid service");
// 		}
// 	});
// });

$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "free-videography") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("#photography-services-container").show();

			document.getElementById("st-videography-option-price").innerHTML =
				"$" + document.getElementById("free-videography").value;

			document.getElementById("st-videography-option-lbl").innerHTML =
				"6-Hour Videography";
			document.getElementById("videography-h").value = "6-Hour Videography";
			PtotalPriceG = totalPriceG;
		} else {
			//$('#photography-services-container').hide();
		}
	});
});

$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "no-photography") {
			$("#contact-details-s1-container").show();
			$("#next-prev-container").show();

			$("#next2_div").hide();
			next2Flag = 0;

			document.getElementById("st-photography-option-price").innerHTML =
				"$" + document.getElementById("no-photography").value;

			document.getElementById("st-photography-option-lbl").innerHTML =
				"No Photography";
			document.getElementById("photography-h").value = "No Photography";
		} else {
			//$('#contact-details-s1-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "6-hour-photography") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("#contact-details-s1-container").show();
			$("#next-prev-container").show();

			$("#next2_div").hide();
			next2Flag = 0;

			document.getElementById("st-photography-option-price").innerHTML =
				"$" + document.getElementById("6-hour-photography").value;

			document.getElementById("st-photography-option-lbl").innerHTML =
				"6-Hour Photography";
			document.getElementById("photography-h").value = "6-Hour Photography";

			///

			/*                     
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           
            */

			///
		} else {
			//$('#contact-details-s1-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "8-hour-photography") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("#contact-details-s1-container").show();
			$("#next-prev-container").show();

			$("#next2_div").hide();
			next2Flag = 0;

			document.getElementById("st-photography-option-price").innerHTML =
				"$" + document.getElementById("8-hour-photography").value;

			document.getElementById("st-photography-option-lbl").innerHTML =
				"8-Hour Photography";
			document.getElementById("photography-h").value = "8-Hour Photography";

			///

			/* 
             let upto = 3500;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           }
           
           
           
            */

			///
		} else {
			//$('#contact-details-s1-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "10-hour-photography") {
			//$("#total-an").animate({width: "130px"}, 100);
			//$("#total-an").animate({width: "80px"}, 100);

			$("#contact-details-s1-container").show();
			$("#next-prev-container").show();

			$("#next2_div").hide();
			next2Flag = 0;

			document.getElementById("st-photography-option-price").innerHTML =
				"$" + document.getElementById("10-hour-photography").value;

			document.getElementById("st-photography-option-lbl").innerHTML =
				"10-Hour Photography";
			document.getElementById("photography-h").value = "10-Hour Photography";

			countanm();

			///
			//totalPriceG

			/*                         
                                     
             let upto = 3000;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            
            count.innerHTML = ++upto;
            if (upto === totalPriceG) {
                clearInterval(counts);
            }
           } 
           
           */

			//PtotalPriceG = totalPriceG;

			///
		} else {
			//$('#contact-details-s1-container').hide();
		}
	});
});
//</script>

//<script>
$(document).ready(function () {
	$('input[type="email"]').click(function () {
		if ($(this).attr("id") == "email") {
			$("#contact-details-s2-container").show();
			$("#contact-details-s5-container").show();
		} else {
			//$('#contact-details-s2-container').hide();
		}
	});
});
//</script

//<script>
$(document).ready(function () {
	$('input[type="email"]').click(function () {
		if ($(this).attr("id") == "email") {
			$("#contact-details-s2-container").show();
		} else {
			//$('#contact-details-s2-container').hide();
		}
	});
});
//</script

//<script>
function we_areOptionf() {
	var x = document.getElementById("we_are").value;
	//document.getElementById("demo").innerHTML = "You selected: " + x;

	$("#contact-details-s3-container").show();
}

//</script>

//<script>
function depositeDatef() {
	//var x = document.getElementById("we_are").value;
	//document.getElementById("demo").innerHTML = "You selected: " + x;

	$("#summery-container").show();
}

//</script>

let dayow;

//<script>
function weddingdatef() {
	var x12 = document.forms["form_calc"]["first-couple"].value;
	if (x12 == "" || x12 == null) {
		alert("First Couple field can not be empty before proceed next");
		return false;
	}

	$("#next-prev-container").show();

	$("#contact-details-s5-container").show();

	var weddingDateValue = document.getElementById("wedding_date").value;
	const options = { year: "numeric", month: "2-digit", day: "2-digit" };
	const formattedWeddingDate = new Intl.DateTimeFormat("en-GB", options).format(
		new Date(weddingDateValue),
	);
	document.getElementById("st-wedding-date-id").innerHTML =
		formattedWeddingDate;

	var date = new Date();
	var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

	const inputDate = new Date(lastDay);

	const year = inputDate.getFullYear();
	const month = (inputDate.getMonth() + 1).toString().padStart(2, "0");
	const day = inputDate.getDate().toString().padStart(2, "0");

	const formattedDate = `${year}-${month}-${day}`;

	document.getElementById("deposit-date-h").value = formattedDate;

	document.getElementById("deposit_date").value = formattedDate;

	/*    
    /// date difference
    
    
    const firstDate = formattedDate;
const secondDate = document.getElementById("wedding_date").value;

const firstDateInMs = firstDate.getTime();
const secondDateInMs = secondDate.getTime();

const differenceBtwDates = secondDateInMs - firstDateInMs;

const aDayInMs = 24 * 60 * 60 * 1000;

const daysDiff = Math.round(differenceBtwDates / aDayInMs);

document.getElementById("tt").innerHTML = daysDiff; 
    
  */

	var wd = document.getElementById("wedding_date").value;
	var dd = document.getElementById("deposit_date").value;

	//dayow = date.getDay();

	//document.getElementById("doww").innerHTML = dayow;

	//const firstDate = document.getElementById("deposit_date").value;
	//const secondDate = document.getElementById("wedding_date").value;

	const secondDate = new Date(wd);
	const firstDate = new Date(dd);

	const firstDateInMs = firstDate.getTime();
	const secondDateInMs = secondDate.getTime();

	const differenceBtwDates = secondDateInMs - firstDateInMs;

	const aDayInMs = 24 * 60 * 60 * 1000;

	const daysDiff = Math.round(differenceBtwDates / aDayInMs);

	//document.getElementById("tt").innerHTML = daysDiff;

	netAmountWithoutCleaningCharge = parseInt($("#gt-price-e-h").val());
	cleaningCharge = parseInt($("#cleaning-charge-e-h").val());
	netAmount = netAmountWithoutCleaningCharge + cleaningCharge;

	const weekly = Math.floor(daysDiff / 7);
	const remdayforweekly = daysDiff % 7;
	const weeklyplan = (netAmount * 1 - depoitamountg * 1) / (weekly * 1);
	//const weeklyplan = ((totalPriceG*1) - (50*1))/(weekly*1);
	const weeklyplan2d = parseFloat(weeklyplan).toFixed(2);

	const fortnightly = Math.floor(daysDiff / 14);
	const remdayforfortnightly = daysDiff % 14;
	const fortlyplan = (netAmount * 1 - depoitamountg * 1) / (fortnightly * 1);
	//const fortlyplan = ((totalPriceG*1) - (50*1))/(fortnightly*1);
	const fortlyplan2d = parseFloat(fortlyplan).toFixed(2);

	const monthly = Math.floor(daysDiff / 30);
	const remdayformonthly = daysDiff % 30;
	//alert("The variable named depoitamountg has value:  " + depoitamountg);
	const monthlyplan = (netAmount * 1 - depoitamountg * 1) / (monthly * 1);
	//const monthlyplan = ((totalPriceG*1) - (50*1))/(monthly*1);
	const monthlyplan2d = parseFloat(monthlyplan).toFixed(2);

	document.getElementById("7d").innerHTML =
		"Weekly Payment Plan x " + weekly + " Weeks";
	document.getElementById("weekly-plan-lbl-h").value =
		"Weekly Payment Plan x " + weekly + " Weeks";
	//document.getElementById("7drd").innerHTML = remdayforweekly;
	//document.getElementById("st-weekly-plan").innerHTML = weeklyplan;
	//document.getElementById("st-weekly-plan").innerHTML = weeklyplan2d+" = weekly plan";
	document.getElementById("st-weekly-plan").innerHTML = "$" + weeklyplan2d;
	document.getElementById("weekly-plan-h").value = "$" + weeklyplan2d;
	document.getElementById("st-full-wedding-ro-id-da-awp-ftr").innerHTML =
		"Weekly Payable Amount after deposit  $" + weeklyplan2d;

	document.getElementById("14d").innerHTML =
		"Fortnightly Payment Plan x " + fortnightly + " Fortnights";
	document.getElementById("fortnightly-plan-lbl-h").value =
		"Fortnightly Payment Plan x " + fortnightly + " Fortnights";
	//document.getElementById("14drd").innerHTML = remdayforfortnightly;
	//document.getElementById("st-fortnightly-plan").innerHTML = fortnightlyplan;
	//document.getElementById("st-fortnightly-plan").innerHTML = fortlyplan2d+" = Fortnightly plan";
	document.getElementById("st-fortnightly-plan").innerHTML = "$" + fortlyplan2d;
	document.getElementById("fortnightly-plan-h").value = "$" + fortlyplan2d;

	document.getElementById("30d").innerHTML =
		"Monthly Payment Plan x " + monthly + " Months";
	document.getElementById("monthly-plan-lbl-h").value =
		"Monthly Payment Plan x " + monthly + " Months";
	//document.getElementById("30drd").innerHTML = remdayformonthly;
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan;
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan+" = monthlyplan";
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan+" = Monthly plan";
	document.getElementById("st-monthly-plan").innerHTML = "$" + monthlyplan2d;
	document.getElementById("monthly-plan-h").value = "$" + monthlyplan2d;

	document.getElementById("total-price-e-h").value = totalPriceG;

	document.getElementById("total-price2-e-h").value = "$" + totalPrice2G;

	const discoutnElement = document.getElementById("discount-element");
	const grandTotalElement = document.getElementById("grant-total-element");
	let discountAmount;

	let videoVal = $('input[name="videography-services"]:checked').val();
	let photoVal = $('input[name="photography-services"]:checked').val();

	// Convert to number (important since values are strings)
	videoVal = parseInt(videoVal || 0);
	photoVal = parseInt(photoVal || 0);

	// Check if any selected option is NOT "no" (value 0)
	if (videoVal > 0 || photoVal > 0) {
		console.log("User selected Photgraphy or Videography service");
		afterDiscount = totalPriceG - 1000;
		discoutnElement.innerHTML = "1000";
		grandTotalElement.innerHTML = afterDiscount + cleaningCharge;
		document.getElementById("discount-price-e-h").value = 1000;
		document.getElementById("gt-price-e-h").value =
			afterDiscount + cleaningCharge;
	} else {
		discoutnElement.innerHTML = 0;
		document.getElementById("discount-price-e-h").value = 0;
		grandTotalElement.innerHTML = totalPriceG + cleaningCharge;
		document.getElementById("gt-price-e-h").value =
			totalPriceG + cleaningCharge;
	}
}

//</script>

var total_guest_G = "0";
var no_of_adultG = "0";

var reception_type_adult_price = 0;
var reception_type_children_price = 0;
var reception_type_infant_price = 0;

function totalGuestf() {
	noOfAdult = document.getElementById("adults").value;
	noOfChildren = document.getElementById("children").value;
	var totalNoGuest = noOfAdult * 1 + noOfChildren * 1;

	total_guest_G = totalNoGuest;
	no_of_adultG = noOfAdult;

	if (teaAndCoffeeFlag == 1) {
		document.getElementById("st-os-tea-and-coffee-price").innerHTML =
			"$" + 3 * no_of_adultG;
		document.getElementById("os-tea-and-coffee-price-h").value =
			"$" + 3 * no_of_adultG;
	}

	if (byoAlcoholFlag == 1) {
		byoAlcoholYPrice();
	}

	if (addMixologistYFlag == 1) {
		addMixologistYPrice();
	}

	var buffet = document.getElementById("buffet").checked;
	var canapes = document.getElementById("canapes").checked;
	var feasting = document.getElementById("feasting").checked;
	var finedining = document.getElementById("fine-dining").checked;
	var custommenuprice = document.getElementById("custom-menu").checked;

	if (finedining == false) {
		if (totalNoGuest > 120) {
			tnglmtwrng2.style.display = "none";
			tnglmtwrng.style.display = "block";
		} else {
			tnglmtwrng2.style.display = "none";
			tnglmtwrng.style.display = "none";
		}
	}

	if (finedining == true) {
		if (totalNoGuest > 120) {
			tnglmtwrng.style.display = "none";
			tnglmtwrng2.style.display = "block";
		} else {
			tnglmtwrng.style.display = "none";
			tnglmtwrng2.style.display = "none";
		}
	}

	document.getElementById("total-g").innerHTML = totalNoGuest;
	//document.getElementById("st-total-guest").innerHTML = "Adult: "+noOfAdult+" Children: "+noOfChildren+" Infant: "+noOfInfant+" Total: "+totalNoGuest;
	document.getElementById("total-guest-h").value = totalNoGuest;

	document.getElementById("st-total-guest").innerHTML = totalNoGuest;

	//var buffet = document.getElementById("buffet").checked;
	//var canapes = document.getElementById("canapes").checked;
	//var feasting = document.getElementById("feasting").checked;
	//var finedining = document.getElementById("fine-dining").checked;
	//var custommenuprice = document.getElementById("custom-menu").checked;

	if (buffet == true) {
		if (oneOrTwoCuisineFlag == 1) {
			buffettp = noOfAdult * 75 + noOfChildren * 35;
			if (sundaySurchargeForFoodFlag == 1) {
				buffettp = buffettp * 1 + noOfAdult * 10;
			}
		}

		// if (oneOrTwoCuisineFlag == 2) {
		// 	buffettp = noOfAdult * 85 + noOfChildren * 30;
		// 	if (sundaySurchargeForFoodFlag == 1) {
		// 		buffettp = buffettp * 1 + noOfAdult * 10;
		// 	}
		// }

		document.getElementById("buffet").value = buffettp;
		document.getElementById("st-reception-type-price").innerHTML =
			"$" + buffettp;
		document.getElementById("total-reception-price-h").value = "$" + buffettp;

		///

		//reception_type_adult_price = noOfAdult*80;
		//document.getElementById("st-reception-type-adult-price").innerHTML = "$"+reception_type_adult_price;

		if (oneOrTwoCuisineFlag == 1) {
			reception_type_adult_price = noOfAdult * 75;
			if (sundaySurchargeForFoodFlag == 1) {
				reception_type_adult_price =
					reception_type_adult_price * 1 + noOfAdult * 10;
			}
		}

		// if (oneOrTwoCuisineFlag == 2) {
		// 	reception_type_adult_price = noOfAdult * 85;
		// 	if (sundaySurchargeForFoodFlag == 1) {
		// 		reception_type_adult_price =
		// 			reception_type_adult_price * 1 + noOfAdult * 10;
		// 	}
		// }

		document.getElementById("st-reception-type-adult-price").innerHTML =
			"$" + reception_type_adult_price;

		reception_type_children_price = noOfChildren * 35;
		document.getElementById("st-reception-type-children-price").innerHTML =
			"$" + reception_type_children_price;

		reception_type_infant_price = 0;
		var infantPriceElem = document.getElementById(
			"st-reception-type-infant-price",
		);
		if (infantPriceElem) {
			infantPriceElem.innerHTML = "$" + reception_type_infant_price;
		}

		document.getElementById("total-reception-adult-price-h").value =
			"$" + reception_type_adult_price;

		document.getElementById("total-reception-children-price-h").value =
			"$" + reception_type_children_price;
		document.getElementById("total-reception-infant-price-h").value =
			"$" + reception_type_infant_price;
	}

	if (canapes == true) {
		canapestp = noOfAdult * 90 + noOfChildren * 35 + 600;
		if (sundaySurchargeForFoodFlag == 1) {
			canapestp = canapestp * 1 + noOfAdult * 10;
		}
		document.getElementById("canapes").value = canapestp;
		document.getElementById("st-reception-type-price").innerHTML =
			"$" + canapestp;
		document.getElementById("total-reception-price-h").value = "$" + canapestp;

		reception_type_adult_price = noOfAdult * 90;
		if (sundaySurchargeForFoodFlag == 1) {
			reception_type_adult_price =
				reception_type_adult_price * 1 + noOfAdult * 10;
		}

		document.getElementById("st-reception-type-adult-price").innerHTML =
			"$" + reception_type_adult_price;

		reception_type_children_price = noOfChildren * 35;
		document.getElementById("st-reception-type-children-price").innerHTML =
			"$" + reception_type_children_price;

		reception_type_infant_price = 0;
		var infantPriceElem = document.getElementById(
			"st-reception-type-infant-price",
		);
		if (infantPriceElem) {
			infantPriceElem.innerHTML = "$" + reception_type_infant_price;
		}

		document.getElementById("total-reception-adult-price-h").value =
			"$" + reception_type_adult_price;

		document.getElementById("total-reception-children-price-h").value =
			"$" + reception_type_children_price;
		document.getElementById("total-reception-infant-price-h").value =
			"$" + reception_type_infant_price;
	}

	if (feasting == true) {
		//alert("Hello! I am an alert box!!");
		feastingtp = noOfAdult * 110 + noOfChildren * 35;
		if (sundaySurchargeForFoodFlag == 1) {
			feastingtp = feastingtp * 1 + noOfAdult * 10;
		}

		document.getElementById("feasting").value = feastingtp;
		document.getElementById("st-reception-type-price").innerHTML =
			"$" + feastingtp;
		document.getElementById("total-reception-price-h").value = "$" + feastingtp;

		///

		reception_type_adult_price = noOfAdult * 110;
		if (sundaySurchargeForFoodFlag == 1) {
			reception_type_adult_price =
				reception_type_adult_price * 1 + noOfAdult * 10;
		}

		document.getElementById("st-reception-type-adult-price").innerHTML =
			"$" + reception_type_adult_price;

		reception_type_children_price = noOfChildren * 35;
		document.getElementById("st-reception-type-children-price").innerHTML =
			"$" + reception_type_children_price;

		reception_type_infant_price = 0;
		var infantPriceElem = document.getElementById(
			"st-reception-type-infant-price",
		);
		if (infantPriceElem) {
			infantPriceElem.innerHTML = "$" + reception_type_infant_price;
		}

		document.getElementById("total-reception-adult-price-h").value =
			"$" + reception_type_adult_price;

		document.getElementById("total-reception-children-price-h").value =
			"$" + reception_type_children_price;
		document.getElementById("total-reception-infant-price-h").value =
			"$" + reception_type_infant_price;

		///

		////

		/*
          
                  let upto = 3400;
            let counts = setInterval(updated, 1);

            function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === 3500) {
                clearInterval(counts);
            }
           }  
           
           
           
            */

		/////
	}

	///////////////
	/*
  
      
       if(finedining==true){
           
      finediningtp = noOfAdult*115 + noOfChildren*30;
      document.getElementById("fine-dining").value = finediningtp;
      document.getElementById("st-reception-type-price").innerHTML = "$"+finediningtp;
      document.getElementById("total-reception-price-h").value = "$"+finediningtp;
     
     
     
           ///
      
      reception_type_adult_price = noOfAdult*115;
document.getElementById("st-reception-type-adult-price").innerHTML = "$"+reception_type_adult_price; 


      reception_type_children_price = noOfChildren*30;
document.getElementById("st-reception-type-children-price").innerHTML = "$"+reception_type_children_price; 

      reception_type_infant_price = 0;
var infantPriceElem = document.getElementById("st-reception-type-infant-price");
if(infantPriceElem) {
    infantPriceElem.innerHTML = "$"+reception_type_infant_price;
} 



document.getElementById("total-reception-adult-price-h").value = "$"+reception_type_adult_price;

document.getElementById("total-reception-children-price-h").value = "$"+reception_type_children_price;
document.getElementById("total-reception-infant-price-h").value = "$"+reception_type_infant_price;

      
      
      ///
     
      
 
           
      } 
      
  */
	//////////

	/////////////////////////

	if (finedining == true) {
		if (homeOrPremiumFineDiningFlag == 1) {
			finediningtp = noOfAdult * 120 + noOfChildren * 35;
			if (sundaySurchargeForFoodFlag == 1) {
				finediningtp = finediningtp * 1 + noOfAdult * 10;
			}
		}

		if (homeOrPremiumFineDiningFlag == 2) {
			finediningtp = noOfAdult * 135 + noOfChildren * 35;
			if (sundaySurchargeForFoodFlag == 1) {
				finediningtp = finediningtp * 1 + noOfAdult * 10;
			}
		}

		document.getElementById("fine-dining").value = finediningtp;
		document.getElementById("st-reception-type-price").innerHTML =
			"$" + finediningtp;
		document.getElementById("total-reception-price-h").value =
			"$" + finediningtp;

		///

		if (homeOrPremiumFineDiningFlag == 1) {
			reception_type_adult_price = noOfAdult * 120;
			if (sundaySurchargeForFoodFlag == 1) {
				reception_type_adult_price =
					reception_type_adult_price * 1 + noOfAdult * 10;
			}
		}

		if (homeOrPremiumFineDiningFlag == 2) {
			reception_type_adult_price = noOfAdult * 135;
			if (sundaySurchargeForFoodFlag == 1) {
				reception_type_adult_price =
					reception_type_adult_price * 1 + noOfAdult * 10;
			}
		}

		document.getElementById("st-reception-type-adult-price").innerHTML =
			"$" + reception_type_adult_price;

		reception_type_children_price = noOfChildren * 35;
		document.getElementById("st-reception-type-children-price").innerHTML =
			"$" + reception_type_children_price;

		reception_type_infant_price = 0;
		var infantPriceElem = document.getElementById(
			"st-reception-type-infant-price",
		);
		if (infantPriceElem) {
			infantPriceElem.innerHTML = "$" + reception_type_infant_price;
		}

		document.getElementById("total-reception-adult-price-h").value =
			"$" + reception_type_adult_price;

		document.getElementById("total-reception-children-price-h").value =
			"$" + reception_type_children_price;
		document.getElementById("total-reception-infant-price-h").value =
			"$" + reception_type_infant_price;

		///
	}

	////////////////////

	if (custommenuprice == true) {
		//alert("Hello! I am an alert box!!");

		custom_menu_p = noOfAdult * customMenuPricev + noOfChildren * 35;
		document.getElementById("custom-menu").value = custom_menu_p;
		document.getElementById("st-reception-type-price").innerHTML =
			"$" + custom_menu_p;
		document.getElementById("total-reception-price-h").value =
			"$" + custom_menu_p;

		///

		reception_type_adult_price2 = noOfAdult * customMenuPricev;
		document.getElementById("st-reception-type-adult-price").innerHTML =
			"$" + reception_type_adult_price2;

		reception_type_children_price2 = noOfChildren * 35;
		document.getElementById("st-reception-type-children-price").innerHTML =
			"$" + reception_type_children_price2;

		reception_type_infant_price2 = 0;
		var infantPriceElem2 = document.getElementById(
			"st-reception-type-infant-price",
		);
		if (infantPriceElem2) {
			infantPriceElem2.innerHTML = "$" + reception_type_infant_price2;
		}

		document.getElementById("total-reception-adult-price-h").value =
			"$" + reception_type_adult_price2;

		document.getElementById("total-reception-children-price-h").value =
			"$" + reception_type_children_price2;
		document.getElementById("total-reception-infant-price-h").value =
			"$" + reception_type_infant_price2;

		///
	}

	// Cocktail Hour Calculation
	var artisan_cheese = document.getElementById(
		"artisan-cheese-platters",
	).checked;
	var laneway_grazing = document.getElementById(
		"laneway-style-grazing",
	).checked;
	var event_grazing = document.getElementById("event-style-grazing").checked;
	var cocktail_canapes = document.getElementById("cocktail-canapes").checked;

	if (artisan_cheese == true) {
		if (total_guest_G > 0) {
			cocktail_hour_p = total_guest_G * 14;
			document.getElementById("artisan-cheese-platters").value =
				cocktail_hour_p;
			document.getElementById("st-cocktail-hour-price").innerHTML =
				"$" + cocktail_hour_p;
			document.getElementById("cocktail-hour-price-h").value =
				"$" + cocktail_hour_p;
		} else {
			document.getElementById("st-cocktail-hour-price").innerHTML = "-";
			document.getElementById("cocktail-hour-price-h").value = "-";
		}
	}

	if (laneway_grazing == true) {
		if (total_guest_G > 0) {
			cocktail_hour_p = total_guest_G * 18;
			document.getElementById("laneway-style-grazing").value = cocktail_hour_p;
			document.getElementById("st-cocktail-hour-price").innerHTML =
				"$" + cocktail_hour_p;
			document.getElementById("cocktail-hour-price-h").value =
				"$" + cocktail_hour_p;
		} else {
			document.getElementById("st-cocktail-hour-price").innerHTML = "-";
			document.getElementById("cocktail-hour-price-h").value = "-";
		}
	}

	if (event_grazing == true) {
		if (total_guest_G > 0) {
			cocktail_hour_p = total_guest_G * 22;
			document.getElementById("event-style-grazing").value = cocktail_hour_p;
			document.getElementById("st-cocktail-hour-price").innerHTML =
				"$" + cocktail_hour_p;
			document.getElementById("cocktail-hour-price-h").value =
				"$" + cocktail_hour_p;
		} else {
			document.getElementById("st-cocktail-hour-price").innerHTML = "-";
			document.getElementById("cocktail-hour-price-h").value = "-";
		}
	}

	if (cocktail_canapes == true) {
		if (total_guest_G > 0) {
			cocktail_hour_p = total_guest_G * 32;
			document.getElementById("cocktail-canapes").value = cocktail_hour_p;
			document.getElementById("st-cocktail-hour-price").innerHTML =
				"$" + cocktail_hour_p;
			document.getElementById("cocktail-hour-price-h").value =
				"$" + cocktail_hour_p;
		} else {
			document.getElementById("st-cocktail-hour-price").innerHTML = "-";
			document.getElementById("cocktail-hour-price-h").value = "-";
		}
	} else {
	}

	if (
		!artisan_cheese &&
		!laneway_grazing &&
		!event_grazing &&
		!cocktail_canapes
	) {
		document.getElementById("st-cocktail-hour-price").innerHTML = "-";
		document.getElementById("cocktail-hour-price-h").value = "-";
	}

	// Add Cocktail Hour price to Total Guests row (st-reception-type-price)
	var receptionPriceElem = document.getElementById("st-reception-type-price");
	var cocktailHourPriceValue = document.getElementById(
		"cocktail-hour-price-h",
	).value;

	if (
		receptionPriceElem &&
		cocktailHourPriceValue &&
		cocktailHourPriceValue !== "-"
	) {
		// Get current reception price (remove "$" and parse)
		var receptionPriceText = receptionPriceElem.innerHTML;
		var receptionPriceNum = 0;
		if (
			receptionPriceText &&
			receptionPriceText !== "-" &&
			receptionPriceText !== "$"
		) {
			receptionPriceNum = parseFloat(receptionPriceText.replace("$", "")) || 0;
		}

		// Get cocktail hour price (remove "$" and parse)
		var cocktailPriceNum =
			parseFloat(cocktailHourPriceValue.replace("$", "")) || 0;

		// Calculate combined total
		var combinedTotal = receptionPriceNum + cocktailPriceNum;

		// Update the display
		receptionPriceElem.innerHTML = "$" + combinedTotal;
		// Update the hidden field for email
		document.getElementById("total-reception-price-h").value =
			"$" + combinedTotal;
	}

	document.getElementById("st-total-adult").innerHTML = noOfAdult;
	document.getElementById("st-total-children").innerHTML = noOfChildren;
}

function lastDate() {
	var ld = Date.today().clearTime().moveToLastDayOfMonth();
	var lastday = ld.toString("MM/dd/yyyy");

	document.getElementById("deposit_date").value = lastday;
	document.getElementById("deposit_date").innerHTML = lastday;

	// alert(lastday);
}

function differencebtw2datef() {
	const firstDate = new Date("05/10/2022"); // 10th May, 2022
	const secondDate = new Date(); // today, 14th May, 2022

	const firstDateInMs = firstDate.getTime();
	const secondDateInMs = secondDate.getTime();

	const differenceBtwDates = secondDateInMs - firstDateInMs;

	const aDayInMs = 24 * 60 * 60 * 1000;

	const daysDiff = Math.round(differenceBtwDates / aDayInMs);

	//document.getElementById("tt").innerHTML = daysDiff;
}

var dayFlag = 0;

function weddingdatef2() {
	//$("#next-prev-container").show();

	$("input[type=radio][name=one-or-two-cuisine-buffet]").prop("checked", false);
	$("input[type=radio][name=house-fine-dining-or-premium-fine-dining]").prop(
		"checked",
		false,
	);
	$("input[type=radio][name=result]").prop("checked", false);
	$("input[type=radio][name=reception-type]").prop("checked", false);
	$("input[type=radio][name=cocktail-hour]").prop("checked", false);

	$("input[type=checkbox][name=o-ao-none]").prop("checked", false);
	$("input[type=checkbox][name=photobooth]").prop("checked", false);
	$("input[type=checkbox][name=teaser]").prop("checked", false);
	$("input[type=checkbox][name=champagne-tower]").prop("checked", false);
	$("input[type=checkbox][name=wedding-rehearsal]").prop("checked", false);
	$("input[type=checkbox][name=tea-and-coffee]").prop("checked", false);
	$("input[type=checkbox][name=3d-styling-tool]").prop("checked", false);
	$("input[type=checkbox][name=audio-guest-book]").prop("checked", false);

	$("input[type=radio][name=byo-alcohol-yn]").prop("checked", false);
	$("input[type=radio][name=bar-tab]").prop("checked", false);
	$("input[type=radio][name=add-mixologist-yn]").prop("checked", false);
	$("input[type=radio][name=level-of-styling]").prop("checked", false);
	$("input[type=radio][name=videography-services]").prop("checked", false);
	$("input[type=radio][name=photography-services]").prop("checked", false);
	$("input[type=radio][name=cocktail-hour]").prop("checked", false);

	document.getElementById("adults").value = "";
	document.getElementById("children").value = "";

	document.getElementById("buffet").value = 0;
	document.getElementById("canapes").value = 0;
	document.getElementById("feasting").value = 0;
	document.getElementById("fine-dining").value = 0;

	$("#house-fine-dining-or-premium-fine-dining-container").hide();
	$("#one-or-two-cuisine-buffet").hide();

	if (next2Flag == 1) {
		$("#next2_div").show();
	}

	if (next2Flag == 0) {
		$("#next2_div").hide();
	}

	$("input[type=radio][name=venue-type]").prop("checked", false);
	$("input[type=radio][name=venue-type-2]").prop("checked", false);

	document.getElementById("st-wedding-date-id").innerHTML =
		document.getElementById("wedding_date").value;

	var date = new Date();
	var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

	const inputDate = new Date(lastDay);

	const year = inputDate.getFullYear();
	const month = (inputDate.getMonth() + 1).toString().padStart(2, "0");
	const day = inputDate.getDate().toString().padStart(2, "0");

	const formattedDate = `${year}-${month}-${day}`;

	document.getElementById("deposit-date-h").value = formattedDate;

	document.getElementById("deposit_date").value = formattedDate;

	var wd = document.getElementById("wedding_date").value;
	var dd = document.getElementById("deposit_date").value;

	const WDate = new Date(wd);

	let dayow = WDate.getUTCDay();

	//document.getElementById("doww").innerHTML = dayow;

	if (dayow == 0) {
		sundaySurchargeForFoodFlag = 1;
	} else {
		sundaySurchargeForFoodFlag = 0;
	}

	if (dayow == 0 || dayow == 5) {
		$("#wedding-type-container-2").show();
		$("#wedding-type-container").hide();

		// Sunday (0) or Friday (5) = $5,000
		document.getElementById("full-wedding").value = 5500;
		document.getElementById("micro-wedding").value = 5500;
		document.getElementById("full-wedding-2").value = 5500;
		document.getElementById("micro-wedding-2").value = 5500;
		dayFlag = 1;
		//sundaySurchargeForFoodFlag=1;

		//$("input[type=radio][name=venue-type-2]").prop('checked', false);
		//$("input[type=radio][name=venue-type]").prop('checked', true);
	}

	if (dayow == 1 || dayow == 2 || dayow == 3) {
		$("#wedding-type-container").show();
		$("#wedding-type-container-2").hide();
		// Monday (1), Tuesday (2), Wednesday (3) = $3,000
		document.getElementById("full-wedding").value = 3500;
		document.getElementById("micro-wedding").value = 3500;
		dayFlag = 2;

		//$("input[type=radio][name=venue-type]").prop('checked', false);
		//$("input[type=radio][name=venue-type-2]").prop('checked', true);
	}

	if (dayow == 4) {
		$("#wedding-type-container").show();
		$("#wedding-type-container-2").hide();
		dayFlag = 2;

		// Thursday (4) = $4,000
		document.getElementById("full-wedding").value = 4500;
		document.getElementById("micro-wedding").value = 4500;

		//$("input[type=radio][name=venue-type]").prop('checked', false);
	}

	if (dayow == 6) {
		$("#wedding-type-container").show();
		$("#wedding-type-container-2").hide();
		dayFlag = 2;

		// Saturday (6) = $6,000
		document.getElementById("full-wedding").value = 7000;
		document.getElementById("micro-wedding").value = 7000;

		//$("input[type=radio][name=venue-type]").prop('checked', false);
	}
}

function verificationcode() {
	let vcjsv = Math.floor(Math.random() * 100000 + 100000);
	//document.getElementById("demo").innerHTML = vcjsv;

	document.getElementById("vcid").innerHTML = vcjsv;

	var vericode = (document.getElementById("vcid").value = vcjsv);

	document.getElementById("vcid").innerHTML = vericode;

	document.getElementById("scouplename-id").innerHTML = vericode;

	document.getElementById("s_name_h-id").value = document.getElementById(
		"initial-contact-name-id",
	).value;

	document.getElementById("s_email_h-id").value =
		document.getElementById("otp-email-id").value;
}

function vcode_update() {
	var input_vericode = document.getElementById("vc-id").value;

	//alert("verification input");

	document.getElementById("vc-input-value-id").innerHTML = input_vericode;

	var vericode_sent = document.getElementById("vcid").value;

	//alert("verification sent");

	//alert("Hello! I am an alert box!!");

	if (input_vericode == vericode_sent) {
		//alert("verification Successful!!");
		document.getElementById("s_status_h-id").value = "verified";
		//$('#vc_s_container_id').show();
		//$('#head-container').show();
		//$('#calc-main').show();
		//document.getElementById("vc_s_container_id").style.display = "block";
		//document.getElementById("head-container").style.display = "block";
		//document.getElementById("calc-main").style.display = "block";
		$("#veri-email_container").hide();
		$("#veri-code-submit_container").hide();

		document.getElementById("calculator_container").style.display = "block";
		// document.getElementById("email-verification-container").style.display = "none";
		//document.getElementById("iniemcont").style.display = "none";
	} else {
		alert("verification code incorrect");
		//document.getElementById("send_vc_container_id").style.display = "block";
		$("#veri-email_container").show();
		$("#veri-code-submit_container").show();

		document.getElementById("calculator_container").style.display = "none";
	}
}

function upemlnamefldhdn() {
	document.getElementById("s_name_h-id").value = document.getElementById(
		"initial-contact-name-id",
	).value;

	document.getElementById("s_email_h-id").value =
		document.getElementById("otp-email-id").value;
	$("#check-verification-email").show();
}

function validateForm3() {
	if (dayFlag == 2) {
		var x = document.forms["form_calc"]["venue-type"].value;
		if (x == "" || x == null) {
			alert("Venue Type must be selected before proceed next");
			return false;
		}
	}

	if (dayFlag == 1) {
		var y = document.forms["form_calc"]["venue-type-2"].value;
		if (y == "" || y == null) {
			alert("Venue Type must be selected before proceed next");
			return false;
		}
	}

	var x2 = document.forms["form_calc"]["reception-type"].value;
	if (x2 == "" || x2 == null) {
		alert("Reception Type must be selected before proceed next");
		return false;
	}

	var x2_5 = document.forms["form_calc"]["cocktail-hour"].value;
	if (x2_5 == "" || x2_5 == null) {
		alert("Cocktail Hour must be selected before proceed next");
		return false;
	}

	var x3 = document.forms["form_calc"]["adults"].value;
	if (x3 == "" || x3 == null) {
		alert("Adults field can not be empty before proceed next");
		return false;
	}

	var x4 = document.forms["form_calc"]["children"].value;
	if (x4 == "" || x4 == null) {
		alert("Children field can not be empty before proceed next");
		return false;
	}

	var oa1 = document.getElementById("o-ao-none");
	//var oa3 = document.getElementById("mc");
	var oa4 = document.getElementById("photobooth");
	//var oa5 = document.getElementById("house-celebrant");
	var oa6 = document.getElementById("teaser");
	var oa7 = document.getElementById("champagne-tower");
	var oa8 = document.getElementById("wedding-rehearsal");
	var oa9 = document.getElementById("tea-and-coffee");
	var oa11 = document.getElementById("3d-styling-tool");
	var oa12 = document.getElementById("audio-guest-book");

	if (!oa1.checked) {
		if (
			!oa4.checked &&
			!oa7.checked &&
			!oa8.checked &&
			!oa9.checked &&
			!oa11.checked &&
			!oa12.checked
		) {
			alert(
				"At least one of the optional addons must be selected before proceed next",
			);
			return false;
		}
	}

	var x6 = document.forms["form_calc"]["byo-alcohol-yn"].value;
	if (x6 == "" || x6 == null) {
		alert("Bring Your Own Alcohol Option must be selected before proceed next");
		return false;
	}

	// if (byoAlcoholFlag == 1) {
	// 	var x7 = document.forms["form_calc"]["add-mixologist-yn"].value;
	// 	if (x7 == "" || x7 == null) {
	// 		alert("Add Mixologist Option must be selected before proceed next");
	// 		return false;
	// 	}
	// }

	var x8 = document.forms["form_calc"]["silk-or-faux"].value;
	if (x8 == "" || x8 == null) {
		//alert("Type of Event Styling Option must be selected before proceed next");
		return false;
	}

	if (typeOfStyleFlag == 1) {
		var x9 = document.forms["form_calc"]["level-of-styling"].value;
		if (x9 == "" || x9 == null) {
			alert("Level of Styling Option must be selected before proceed next");
			return false;
		}
	}

	if (typeOfStyleFlag == 2) {
		var y9 = document.forms["form_calc"]["fr-level-of-styling"].value;
		if (y9 == "" || y9 == null) {
			alert("Level of Styling Option must be selected before proceed next");
			return false;
		}
	}

	var x10 = document.forms["form_calc"]["videography-services"].value;
	if (x10 == "" || x10 == null) {
		alert("Videography Services Option must be selected before proceed next");
		return false;
	}

	var x11 = document.forms["form_calc"]["photography-services"].value;
	if (x11 == "" || x11 == null) {
		alert("Photography Services Option must be selected before proceed next");
		return false;
	}
}

function validateForm4() {
	var x12 = document.forms["form_calc"]["first-couple"].value;
	if (x12 == "" || x12 == null) {
		//alert("First Couple field can not be empty before proceed next");
		return false;
	}

	var x13 = document.forms["form_calc"]["second-couple"].value;
	if (x13 == "" || x13 == null) {
		alert("Second Couple field can not be empty before proceed next");
		return false;
	}

	var x14 = document.forms["form_calc"]["email"].value;
	if (x14 == "" || x14 == null) {
		alert("Email field can not be empty before proceed next");
		return false;
	}

	var x15 = document.forms["form_calc"]["phone"].value;
	if (x15 == "" || x15 == null) {
		alert("Phone field can not be empty before proceed next");
		return false;
	}
}

$(document).ready(function () {
	$('input[type="text"]').click(function () {
		if ($(this).attr("id") == "first_couple") {
			$("#contact-details-s2-container").show();
			$("#contact-details-s4-container").show();
		} else {
			//$('#contact-details-s2-container').hide();
		}
	});
});

$(document).ready(function () {
	$('input[type="text"]').click(function () {
		if ($(this).attr("id") == "second_couple") {
			$("#contact-details-s2-container").show();
			$("#contact-details-s4-container").show();
		} else {
			//$('#contact-details-s2-container').hide();
		}
	});
});

$(document).ready(function () {
	$('input[type="phone"]').click(function () {
		if ($(this).attr("id") == "phone") {
			$("#contact-details-s2-container").show();
			$("#contact-details-s4-container").show();
		} else {
			//$('#contact-details-s2-container').hide();
		}
	});
});

function promoDiscountedPaymentPlanF() {
	var date = new Date();
	var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

	const inputDate = new Date(lastDay);

	const year = inputDate.getFullYear();
	const month = (inputDate.getMonth() + 1).toString().padStart(2, "0");
	const day = inputDate.getDate().toString().padStart(2, "0");

	const formattedDate = `${year}-${month}-${day}`;

	document.getElementById("deposit-date-h").value = formattedDate;

	document.getElementById("deposit_date").value = formattedDate;

	var wd = document.getElementById("wedding_date").value;
	var dd = document.getElementById("deposit_date").value;

	const secondDate = new Date(wd);
	const firstDate = new Date(dd);

	const firstDateInMs = firstDate.getTime();
	const secondDateInMs = secondDate.getTime();

	const differenceBtwDates = secondDateInMs - firstDateInMs;

	const aDayInMs = 24 * 60 * 60 * 1000;

	const daysDiff = Math.round(differenceBtwDates / aDayInMs);

	//document.getElementById("tt").innerHTML = daysDiff;

	const weekly = Math.floor(daysDiff / 7);
	const remdayforweekly = daysDiff % 7;
	const weeklyplan =
		(totalPriceDiscountG * 1 - depoitamountg * 1) / (weekly * 1);
	//const weeklyplan = ((totalPriceDiscountG*1) - (50*1))/(weekly*1);
	const weeklyplan2d = parseFloat(weeklyplan).toFixed(2);

	const fortnightly = Math.floor(daysDiff / 14);
	const remdayforfortnightly = daysDiff % 14;
	const fortlyplan =
		(totalPriceDiscountG * 1 - depoitamountg * 1) / (fortnightly * 1);
	//const fortlyplan = ((totalPriceDiscountG*1) - (50*1))/(fortnightly*1);
	const fortlyplan2d = parseFloat(fortlyplan).toFixed(2);

	const monthly = Math.floor(daysDiff / 30);
	const remdayformonthly = daysDiff % 30;
	//alert("The variable named depoitamountg has value:  " + depoitamountg);
	const monthlyplan =
		(totalPriceDiscountG * 1 - depoitamountg * 1) / (monthly * 1);
	//const monthlyplan = ((totalPriceDiscountG*1) - (50*1))/(monthly*1);
	const monthlyplan2d = parseFloat(monthlyplan).toFixed(2);

	document.getElementById("7d").innerHTML =
		"Weekly Payment Plan x " + weekly + " Weeks";
	document.getElementById("weekly-plan-lbl-h").value =
		"Weekly Payment Plan x " + weekly + " Weeks";
	//document.getElementById("7drd").innerHTML = remdayforweekly;
	//document.getElementById("st-weekly-plan").innerHTML = weeklyplan;
	//document.getElementById("st-weekly-plan").innerHTML = weeklyplan2d+" = weekly plan";
	document.getElementById("st-weekly-plan").innerHTML = "$" + weeklyplan2d;
	document.getElementById("weekly-plan-h").value = "$" + weeklyplan2d;
	document.getElementById("st-full-wedding-ro-id-da-awp-ftr").innerHTML =
		"Weekly Payable Amount after deposit  $" + weeklyplan2d;

	document.getElementById("14d").innerHTML =
		"Fortnightly Payment Plan x " + fortnightly + " Fortnights";
	document.getElementById("fortnightly-plan-lbl-h").value =
		"Fortnightly Payment Plan x " + fortnightly + " Fortnights";
	//document.getElementById("14drd").innerHTML = remdayforfortnightly;
	//document.getElementById("st-fortnightly-plan").innerHTML = fortnightlyplan;
	//document.getElementById("st-fortnightly-plan").innerHTML = fortlyplan2d+" = Fortnightly plan";
	document.getElementById("st-fortnightly-plan").innerHTML = "$" + fortlyplan2d;
	document.getElementById("fortnightly-plan-h").value = "$" + fortlyplan2d;

	document.getElementById("30d").innerHTML =
		"Monthly Payment Plan x " + monthly + " Months";
	document.getElementById("monthly-plan-lbl-h").value =
		"Monthly Payment Plan x " + monthly + " Months";
	//document.getElementById("30drd").innerHTML = remdayformonthly;
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan;
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan+" = monthlyplan";
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan+" = Monthly plan";
	document.getElementById("st-monthly-plan").innerHTML = "$" + monthlyplan2d;
	document.getElementById("monthly-plan-h").value = "$" + monthlyplan2d;

	document.getElementById("total-price-e-h").value = totalPriceDiscountG;

	document.getElementById("total-price2-e-h").value = "$" + totalPrice2G;
}

function incorrectPromoDiscountedPaymentPlanF() {
	var date = new Date();
	var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

	const inputDate = new Date(lastDay);

	const year = inputDate.getFullYear();
	const month = (inputDate.getMonth() + 1).toString().padStart(2, "0");
	const day = inputDate.getDate().toString().padStart(2, "0");

	const formattedDate = `${year}-${month}-${day}`;

	document.getElementById("deposit-date-h").value = formattedDate;

	document.getElementById("deposit_date").value = formattedDate;

	var wd = document.getElementById("wedding_date").value;
	var dd = document.getElementById("deposit_date").value;

	const secondDate = new Date(wd);
	const firstDate = new Date(dd);

	const firstDateInMs = firstDate.getTime();
	const secondDateInMs = secondDate.getTime();

	const differenceBtwDates = secondDateInMs - firstDateInMs;

	const aDayInMs = 24 * 60 * 60 * 1000;

	const daysDiff = Math.round(differenceBtwDates / aDayInMs);

	//document.getElementById("tt").innerHTML = daysDiff;

	const weekly = Math.floor(daysDiff / 7);
	const remdayforweekly = daysDiff % 7;
	const weeklyplan = (totalPriceG * 1 - depoitamountg * 1) / (weekly * 1);
	//const weeklyplan = ((totalPriceG*1) - (50*1))/(weekly*1);
	const weeklyplan2d = parseFloat(weeklyplan).toFixed(2);

	const fortnightly = Math.floor(daysDiff / 14);
	const remdayforfortnightly = daysDiff % 14;
	const fortlyplan = (totalPriceG * 1 - depoitamountg * 1) / (fortnightly * 1);
	//const fortlyplan = ((totalPriceG*1) - (50*1))/(fortnightly*1);
	const fortlyplan2d = parseFloat(fortlyplan).toFixed(2);

	const monthly = Math.floor(daysDiff / 30);
	const remdayformonthly = daysDiff % 30;
	//alert("The variable named depoitamountg has value:  " + depoitamountg);
	const monthlyplan = (totalPriceG * 1 - depoitamountg * 1) / (monthly * 1);
	//const monthlyplan = ((totalPriceG*1) - (50*1))/(monthly*1);
	const monthlyplan2d = parseFloat(monthlyplan).toFixed(2);

	document.getElementById("7d").innerHTML =
		"Weekly Payment Plan x " + weekly + " Weeks";
	document.getElementById("weekly-plan-lbl-h").value =
		"Weekly Payment Plan x " + weekly + " Weeks";
	//document.getElementById("7drd").innerHTML = remdayforweekly;
	//document.getElementById("st-weekly-plan").innerHTML = weeklyplan;
	//document.getElementById("st-weekly-plan").innerHTML = weeklyplan2d+" = weekly plan";
	document.getElementById("st-weekly-plan").innerHTML = "$" + weeklyplan2d;
	document.getElementById("weekly-plan-h").value = "$" + weeklyplan2d;
	document.getElementById("st-full-wedding-ro-id-da-awp-ftr").innerHTML =
		"Weekly Payable Amount after deposit  $" + weeklyplan2d;

	document.getElementById("14d").innerHTML =
		"Fortnightly Payment Plan x " + fortnightly + " Fortnights";
	document.getElementById("fortnightly-plan-lbl-h").value =
		"Fortnightly Payment Plan x " + fortnightly + " Fortnights";
	//document.getElementById("14drd").innerHTML = remdayforfortnightly;
	//document.getElementById("st-fortnightly-plan").innerHTML = fortnightlyplan;
	//document.getElementById("st-fortnightly-plan").innerHTML = fortlyplan2d+" = Fortnightly plan";
	document.getElementById("st-fortnightly-plan").innerHTML = "$" + fortlyplan2d;
	document.getElementById("fortnightly-plan-h").value = "$" + fortlyplan2d;

	document.getElementById("30d").innerHTML =
		"Monthly Payment Plan x " + monthly + " Months";
	document.getElementById("monthly-plan-lbl-h").value =
		"Monthly Payment Plan x " + monthly + " Months";
	//document.getElementById("30drd").innerHTML = remdayformonthly;
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan;
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan+" = monthlyplan";
	//document.getElementById("st-monthly-plan").innerHTML = monthlyplan+" = Monthly plan";
	document.getElementById("st-monthly-plan").innerHTML = "$" + monthlyplan2d;
	document.getElementById("monthly-plan-h").value = "$" + monthlyplan2d;

	document.getElementById("total-price-e-h").value = totalPriceG;

	document.getElementById("total-price2-e-h").value = "$" + totalPrice2G;
}

function customBarTabPriceF() {
	customBarTabPricev = document.getElementById("custom-bar-tab-price").value;

	$("input[type=radio][name=bar-tab]").prop("checked", false);

	if (customBarTabPricev >= 0 && customBarTabPricev <= 2000) {
		$("#bar-tab-custom-price-alert").show();
		document.getElementById("btminp").innerHTML = "Price: $2000";

		document.getElementById("bar-tab-yn-h").value = "No";
		document.getElementById("bar-tab-price-h").value = "0";
	} else {
		$("#bar-tab-custom-price-alert").hide();
		$("input[type=radio][name=bar-tab]").prop("checked", true);
		document.getElementById("bar-tab").value = customBarTabPricev;
		document.getElementById("btminp").innerHTML =
			"Price: $" + customBarTabPricev;

		document.getElementById("st-bar-tab-lbl").innerHTML = "Yes";

		document.getElementById("st-bar-tab-price").innerHTML =
			"$" + document.getElementById("custom-bar-tab-price").value;

		document.getElementById("bar-tab-yn-h").value = "Yes";
		document.getElementById("bar-tab-price-h").value = document.getElementById(
			"custom-bar-tab-price",
		).value;
	}

	//alert("Bar Tab alert");
}

$(document).ready(function () {
	$('input[type="radio"]').click(function () {
		if ($(this).attr("id") == "bar-tab") {
			document.getElementById("st-bar-tab-lbl").innerHTML = "Yes";
			document.getElementById("st-bar-tab-price").innerHTML = "$2000";

			document.getElementById("bar-tab-yn-h").value = "Yes";
			document.getElementById("bar-tab-price-h").value = "2000";
		} else {
			//$('#videography-services-container').hide();
		}
	});
});

$(document).ready(function () {
	// Extract and clean the total price
	//var total_price_text = $('#counter').text().replace(/[^\d.-]/g, '').trim();
	//var total_price = parseFloat(total_price_text) || 0;

	//var total_price = totalPriceG;

	var discounted_total_price_v = 0;

	$("#pay-in-full-and-save-yes").change(function () {
		if ($(this).is(":checked")) {
			netAmount = parseInt($("#gt-price-e-h").val());
			// Calculate 10% discount
			// discounted_total_price_v = totalPriceG - 0.1 * totalPriceG;
			discounted_total_price_v = netAmount - 0.1 * netAmount;
			// Display the discounted price
			$("#discounted-total-price").text(
				"Discounted price: $" + discounted_total_price_v.toFixed(2),
			);
			document.getElementById("discounted-total-price-h").value =
				"$" + discounted_total_price_v;
		} else {
			// Reset discounted value and clear the display
			discounted_total_price_v = 0;
			$("#discounted-total-price").text("");
			document.getElementById("discounted-total-price-h").value = "-";
		}
	});
});

//</script>
