<?php /* Template Name: Wedding Spend Estimate BP */ ?>

<?php

/////////////////////

function set_html_mail_content_type() {
    return 'text/html';
}
add_filter('wp_mail_content_type', 'set_html_mail_content_type');


/*

$recipient = 'a.k.m.saifulhoque@gmail.com';
//$recipient = sanitize_text_field($_POST["otp_email-name"]);
$subject = 'Your Account Information';
$body = '<html><body>';
$body .= '<h1>Your verification code is:</h1>';
$body .= '<h1>';
$body .= sanitize_text_field($_POST["vcnhn"]);
$body .= '</h1>';
$body .= '<h1>';
$body .= sanitize_text_field($_POST["vc-input-value-name"]);
$body .= '</h1>';
$body .= '<h1>Initial contact name : </h1>';
$body .= '<h1>';
$body .= sanitize_text_field($_POST["initial-contact-name_name"]);
$body .= '</h1>';
$body .= '<h1>Initial contact person email address : </h1>';
$body .= '<h1>';
$body .= sanitize_text_field($_POST["otp_email-name"]);
$body .= '</h1>';
$body .= '</body></html>';

*/

//wp_mail($recipient, $subject, $body);

// Reset content type to avoid affecting other emails
//remove_filter('wp_mail_content_type', 'set_html_mail_content_type');


//echo '<h1>A verification code was sent to your email address. Please check and verify your email.</h1>';


///////////////////// 



//function set_html_mail_content_type() {
  //  return 'text/html';
//}
//add_filter('wp_mail_content_type', 'set_html_mail_content_type');

//if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST["cf-submitted"])) {



        $name = sanitize_text_field($_POST["first-couple"]);
        $email = sanitize_email($_POST["email"]); 
        
          
        
        $venue_type = sanitize_text_field($_POST["venue-type"]);
        $byo_alcohol = sanitize_text_field($_POST["byo-alcohol"]);
        
        $message = '<html><body>';
        $message .= '<h1>Your provided information is:</h1>';
        
    /*    
        $message .= sanitize_text_field($_POST["venue-type"]);
        $message .= "[=venue-type==]";        
        $message .= sanitize_text_field($_POST["byo-alcohol"]);
        $message .= "[=byo-alcohol==]";        
        $message .= sanitize_text_field($_POST["videobooth"]);
        $message .= "[=videobooth==]";
        $message .= sanitize_text_field($_POST["mc"]);
        $message .= "[=mc==]";        
        $message .= sanitize_text_field($_POST["photobooth"]);
        $message .= "[=photobooth==]";        
        $message .= sanitize_text_field($_POST["house-celebrant"]);
        $message .= "[=house-celebrant==]";        
        $message .= sanitize_text_field($_POST["teaser"]);
        $message .= "[=teaser==]";        
        $message .= sanitize_text_field($_POST["champagne-tower"]);
        $message .= "[=champagne-tower==]";        
        $message .= sanitize_text_field($_POST["wedding-rehearsal"]);
        $message .= "[=wedding-rehearsal==]";        
        $message .= sanitize_text_field($_POST["level-of-styling"]);
        $message .= "[=level-of-styling==]";        
        $message .= sanitize_text_field($_POST["videography-services"]);
        $message .= "[=videography-services==]";        
        $message .= sanitize_text_field($_POST["photography-services"]);
        $message .= "[=photography-services==]";
        $message .= sanitize_text_field($_POST["first-couple"]);
        $message .= "[=first-couple==]";
        $message .= sanitize_text_field($_POST["second-couple"]);
        $message .= "[=second-couple==]";        
        $message .= sanitize_text_field($_POST["contact-method"]); 
        $message .= "[=contact-method==]";        
        $message .= sanitize_text_field($_POST["we-are"]); 
        $message .= "[=we-are==]";        
        $message .= sanitize_text_field($_POST["wedding-date"]); 
        $message .= "[=wedding-date==]";        
        $message .= sanitize_text_field($_POST["deposit-date"]);
        $message .= "[=deposit-date==]";        
        $message .= sanitize_text_field($_POST["wedding-date-name"]);
        $message .= "[===]";        
        $message .= sanitize_text_field($_POST["deposit-date-name"]); 
        $message .= "[===]";        
        $message .= sanitize_text_field($_POST["numberofadult-name"]);
        $message .= "[===]";        
        $message .= sanitize_text_field($_POST["numberofchildren-name"]);
        $message .= "[===]";        
        $message .= sanitize_text_field($_POST["numberofinfant-name"]); 
        $message .= "[===]";        
        //$message = sanitize_textarea_field($_POST["cf-message"]);
        
        
        */
        
        
////   Email  template starts
        
        
        
        // $message .= '<h1>Your provided information is:</h1>';
        
        // $message .= sanitize_text_field($_POST["wedding-date"]);
        
        
               $message .= '<div class="summary-inner-1">
      <h2>Summary</h2>
      <table style="width:100%;">
        <tbody><tr style="background-color:#fff;">
          <th style="width: 33%; color:#000;">Description</th>
          <th style="width: 44%; color:#000;">Information</th>
          <th style="color:#000;">Price</th>
        </tr>
        <tr>
          <td>Event Date</td>
          <td><p id="st-wedding-date-id">';
          
          $message .= sanitize_text_field($_POST["wedding-date"]);
          
           $message .= '</p></td>
          <td>-</td>
        </tr>
        <tr>
          <td>Venue Hire</td>
          <td><p id="st-full-wedding-ro-id-lbl">';
          $message .= sanitize_text_field($_POST["venue-type-h"]);
          
           $message .= '</p></td>
          <td><p id="st-full-wedding-ro-id">';
        //$message .= "$";
        //$message .= sanitize_text_field($_POST["venue-type"]);
        
        $message .= sanitize_text_field($_POST["venue-price-h"]);
        
        $message .= '</p></td>
        </tr>
        <tr>
          <td>Cocktail Hour</td>
          <td><p id="st-cocktail-hour-lbl">';
           $message .= sanitize_text_field($_POST["cocktail-hour-h"]);
           $message .= '</p></td>
          <td><p id="st-cocktail-hour-price">';
          
          $message .= sanitize_text_field($_POST["cocktail-hour-price-h"]);
           $message .= '</p></td>
        </tr>
        <tr>
          <td>Reception Style</td>
          <td><p id="st-reception-type-lbl">';
           $message .= sanitize_text_field($_POST["reception-type-h"]);
           $message .= '</p></td>
          <td>-</td>
        </tr>
        <tr>
          <td>Total Guests:</td>
          <td><p id="st-total-guest">';
          $message .= sanitize_text_field($_POST["total-guest-h"]);
           $message .= '</p></td>
          <td><p id="st-reception-type-price">';
          
          $message .= sanitize_text_field($_POST["total-reception-price-h"]);
           $message .= '</p></td>
        </tr> 
        
        
        <tr>
          <td>Adults:</td>
          <td><p id="st-total-guest">';
          $message .= sanitize_text_field($_POST["adults"]);
           $message .= '</p></td>
          <td><p id="st-reception-type-price">';
          
          $message .= sanitize_text_field($_POST["total-reception-adult-price-h"]);
           $message .= '</p></td>
        </tr>  
        
         <tr>
          <td>Children:</td>
          <td><p id="st-total-guest">';
          $message .= sanitize_text_field($_POST["children"]);
           $message .= '</p></td>
          <td><p id="st-reception-type-price">';
          
          $message .= sanitize_text_field($_POST["total-reception-children-price-h"]);
           $message .= '</p></td>
        </tr>        
        
                
        <tr>
          <td><b>Optional Addons</b></td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          //$message .= sanitize_text_field($_POST["total-price2-e-h"]);
          
           $message .= '</p></div></td>
        </tr>
        
 
 
        
        
         <tr>
          <td>Videobooth </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-videobooth-price-h"]);
          
           $message .= '</p></div></td>
         </tr>
         
         <tr>
          <td>Photobooth </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-photobooth-price-h"]);
          
           $message .= '</p></div></td>
         </tr>
         
         <tr>
          <td>Teaser </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-teaser-price-h"]);
          
           $message .= '</p></div></td>
         </tr>
         <tr>
          <td>Champagne Tower </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-champagne-tower-price-h"]);
          
           $message .= '</p></div></td>
         </tr>
         <tr>
          <td>Wedding Rehearsal </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-wedding-rehearsal-price-h"]);
          
           $message .= '</p></div></td>
         </tr>
         <tr>
          <td>Tea and Coffee </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-tea-and-coffee-price-h"]);
          
           $message .= '</p></div></td>
         </tr>
         <tr>
          <td>Grazing Platter </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-grazing-platter-price-h"]);
          
           $message .= '</p></div></td>
         </tr>
         
         <tr>
          <td>3D Styling Tool </td>
          <td><p id="st-optional-services-lbl">';
          
          //$message .= sanitize_text_field($_POST["optional-addon-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          
          $message .= sanitize_text_field($_POST["os-3d-styling-tool-price-h"]);
          
           $message .= '</p></div></td>
         </tr>         
        
        <tr>
          <td>BYO Alcohol</td>
          <td><p id="st-optional-services-lbl">';
          
          $message .= sanitize_text_field($_POST["byo-alcohol-yn-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          $message .= "$";
          $message .= sanitize_text_field($_POST["byo-alcohol-yn-price-h"]);
          
           $message .= '</p></div></td>
        </tr> 
        
                <tr>
          <td>Bar Tab</td>
          <td><p id="st-optional-services-lbl">';
          
          $message .= sanitize_text_field($_POST["bar-tab-yn-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          $message .= "$";
          $message .= sanitize_text_field($_POST["bar-tab-price-h"]);
          
           $message .= '</p></div></td>
        </tr> ';
         
        $message .= '<tr>
          <td>Add Mixologist?</td>
          <td><p id="st-optional-services-lbl">';
          
          $message .= sanitize_text_field($_POST["add-mixologist-yn-h"]);
          
           $message .= '</p></td>
          <td><div id="price2" class="alert alert-info mt-3"><p>';
          $message .= "$";
          $message .= sanitize_text_field($_POST["add-mixologist-yn-price-h"]);
          
           $message .= '</p></div></td>
        </tr> ';        
        

        $message .= '<tr>
          <td>Style type:</td>
          <td><p id="st-basic-styling-lbl">';
         $message .= sanitize_text_field($_POST["level-of-styling-h"]);
           $message .= '</p></td>
          <td><p id="st-basic-styling-price">';
          
        $message .= "$";
        $message .= sanitize_text_field($_POST["level-of-styling-price-h"]);
        
        $message .= '</p></td>
        </tr>
        <tr>
          <td>Videography</td>
          <td><p id="st-videography-option-lbl">';
           $message .= sanitize_text_field($_POST["videography-h"]);
          $message .= '</p></td>
          <td><p id="st-videography-option-price">';
          
          $message .= "$";
          
          $message .= sanitize_text_field($_POST["videography-services"]);
          
          $message .= '</p></td>
        </tr>
        <tr>
          <td>Photography</td>
          <td><p id="st-photography-option-lbl">';
          $message .= sanitize_text_field($_POST["photography-h"]);
           $message .= '</p></td>
          <td><p id="st-photography-option-price">';
          
          $message .= "$";
          
           $message .= sanitize_text_field($_POST["photography-services"]);
           
         
           $message .= '</p></td>
        </tr>
        <tr>
          <td style="font-weight: 800;">Total</td>
          <td>-</td>
          <td style="font-weight: 800;"><div id="price" class="alert alert-info mt-3"><p>';
          
           $message .= sanitize_text_field($_POST["total-price-e-h"]);
           
         
           $message .= '</p> </div></td>
        </tr>

        <tr>
          <td style="font-weight: 800;">Total after 10% Discount</td>
          <td>-</td>
          <td style="font-weight: 800;"><div id="price" class="alert alert-info mt-3"><p>';
          
           $message .= sanitize_text_field($_POST["discounted-total-price-h"]);
           
         
           $message .= '</p> </div></td>
        </tr>

        <tr>
          <td style="font-weight: 800;">Promocode</td>
          <td>-</td>
          <td style="font-weight: 800;"><div id="price" class="alert alert-info mt-3"><p>';
          
           $message .= sanitize_text_field($_POST["promocode-total-price-h"]);
           
         
           $message .= '</p> </div></td>
        </tr>        
        
        
        <tr>
          <td style="font-weight: 800;">Deposit Amount</td>
          <td>-</td>
          <td style="font-weight: 800;"><p id="st-full-wedding-ro-id-da">';
          
          $message .= sanitize_text_field($_POST["deposit-price-h"]);
          
          $message .= '</p></td>
        </tr>

      </tbody></table>
    </div>';
          
          
          
    $message .= '<div class="summary-inner-1">
      <table style="width:100%;">
        <tbody><tr style="background-color:#fff;">
        <th style="width: 77%; color:#000;">Description</th>
        <th style="color:#000;">Payment Plans</th>
        </tr>




        <tr>
          <td>
             <p id="7d">';
             $message .= sanitize_text_field($_POST["weekly-plan-lbl-h"]);
            $message .= ' </p>
          </td>
          <td>
            <p id="st-weekly-plan">';
            $message .= sanitize_text_field($_POST["weekly-plan-h"]);
            $message .= '</p>
          </td>
        </tr>

        <tr>
          <td>
             <p id="14d">';
             $message .= sanitize_text_field($_POST["fortnightly-plan-lbl-h"]);
            $message .= '</p>
          </td>
          <td>
              <p id="st-fortnightly-plan">';
              $message .= sanitize_text_field($_POST["fortnightly-plan-h"]);
              $message .= '</p>
          </td>
        </tr>

        <tr>
          <td>
               <p id="30d">';
             $message .= sanitize_text_field($_POST["monthly-plan-lbl-h"]);
            $message .= '</p>
          </td>
          <td>
               <p id="st-monthly-plan">';
              $message .= sanitize_text_field($_POST["monthly-plan-h"]);
               $message .= '</p>
          </td>
        </tr>






      </tbody></table>
    </div>  ';    
        
        
        
        
        
         $message .= '<div class="summary-inner-1">
      <table style="width:100%;">
        <tbody><tr style="background-color:#fff;">
        <th style="width: 77%; color:#000;">Description</th>
        <th style="color:#000;">Information</th>
        </tr>
        <tr>
          <td>
             <p id="7d">First Couple Name</p>
          </td>
          <td>
            <p id="st-weekly-plan">';
            
            
    $message .= sanitize_text_field($_POST["first-couple"]);        
        
        
     $message .= '</p>
          </td>
        </tr>

        <tr>
          <td>
             <p id="14d">Second Couple Name</p>
          </td>
          <td>
              <p id="st-fortnightly-plan">';
              
       $message .= sanitize_text_field($_POST["second-couple"]);
       
       
       $message .= '</p>
          </td>
        </tr>

        <tr>
          <td>
               <p id="30d">Your Email</p>
          </td>
          <td>
               <p id="st-monthly-plan">';
               
               
         $message .= sanitize_email($_POST["email"]); 
              
              
      $message .= '</p>
          </td>
        </tr>
        
        <tr>
          <td>
               <p id="30d">Your Phone</p>
          </td>
          <td>
               <p id="st-monthly-plan">';
               
               
         $message .= sanitize_text_field($_POST["phone"]); 
              
              
      $message .= '</p>
          </td>
        </tr>
                
         <tr>
          <td>
             <p id="7d">Your Preferred Contact Method</p>
          </td>
          <td>
            <p id="st-weekly-plan">';
            
          $message .= sanitize_text_field($_POST["contact-method"]); 
          
          
          
          $message .= '</p>
          </td>
        </tr>

        <tr>
          <td>
             <p id="14d">We are:</p>
          </td>
          <td>
              <p id="st-fortnightly-plan">';
              
          $message .= sanitize_text_field($_POST["we-are"]);     
     
         $message .= '</p>
          </td>
        </tr>

        <tr>
          <td>
               <p id="30d">Wedding Date</p>
          </td>
          <td>
               <p id="st-monthly-plan">';
               
               
         $message .= sanitize_text_field($_POST["wedding-date"]); 
         
     
       $message .= '</p>
          </td>
        </tr>
        
        <tr>
          <td>
               <p id="30d">Deposit Date</p>
          </td>
          <td>
               <p id="st-monthly-plan">';
     
     $message .= sanitize_text_field($_POST["deposit-date-h"]); 
     
     
      $message .= '</p>
          </td>
        </tr>        






      </tbody></table>
    </div> ';
      
            
        // $message .= '<h1>Your provided information is:</h1>';
        
        // $message .= sanitize_text_field($_POST["wedding-date"]);   
        
       
 
        $message .= '</body></html>';
        
  
////   Email  template ends here
  
             
        
        $headers = "From: $name <$email>" . "\r\n";
        
        
  /*      

        if (wp_mail($email, "Wedding spend estimation Information", $message, $headers)) {
            echo '<div class="message">';
            //echo 'Thanks for contacting us, expect a response soon.';
            echo '</div>';
        } else {
            echo 'An unexpected error occurred! Please make sure you have provided the valid email address';
        }
        
   */ 
   $fc=sanitize_text_field($_POST["first-couple"]); 
   $sc=sanitize_text_field($_POST["second-couple"]);
   $wd=sanitize_text_field($_POST["wedding-date"]);
   
   $ucfc=ucfirst($fc);
   $ucsc=ucfirst($sc);
   
   
   $subject=$ucfc." and ".$ucsc."-The Little Laneway Wedding Estimate-".$wd;
     
 
    
        if (wp_mail("rowan@thelittlelaneway.com.au", $subject, $message, $headers)) {
            echo '<div class="message">';
            //echo 'Thanks for contacting us, expect a response soon.';
            echo '</div>';
        } else {
            echo 'An unexpected error occurred! Please make sure you have provided the valid email address';
        }       
        
        
        if (wp_mail("contact@thelittlelaneway.com.au", $subject, $message, $headers)) {
            echo '<div class="message">';
            //echo 'Thanks for contacting us, expect a response soon.';
            echo '</div>';
        } else {
            echo 'An unexpected error occurred! Please make sure you have provided the valid email address';
        }
         
     
        
        // if (wp_mail("a.k.m.saifulhoque@gmail.com", $subject, $message, $headers)) {
        //     echo '<div class="message">';
        //     //echo 'Thanks for contacting us, expect a response soon.';
        //     echo '</div>';
        // } else {
        //     echo 'An unexpected error occurred! Please make sure you have provided the valid email address';
        // }   


//}



// Reset content type to avoid affecting other emails
remove_filter('wp_mail_content_type', 'set_html_mail_content_type');



    
    
///////////
    
    //echo '<h1>Thank you for reaching us.</h1>';
    //echo '<p>We have received your message and one of our staff member will be in touch with you shortly.</p>';
    
////////////
    




//////////////////////////
function wsec_add_new_wpecinsrt() {


    $email = sanitize_email($_POST["email"]);
    
    $wedding_type = sanitize_text_field($_POST["venue-type-h"]); 
    $number_of_adult = sanitize_text_field($_POST["adults"]); 
    $number_of_children = sanitize_text_field($_POST["children"]); 
    $number_of_infant = "0"; 
    $total_guest = sanitize_text_field($_POST["total-guest-h"]); 
    $reception_style = sanitize_text_field($_POST["reception-type-h"]); 
    $optional_addon = sanitize_text_field($_POST["optional-addon-h"]); 
    $level_of_style = sanitize_text_field($_POST["level-of-styling-h"]); 
    $round_table = sanitize_text_field($_POST["round-table-h"]); 
    $round_table_price = sanitize_text_field($_POST["round-table-price-h"]); 
    $videography_service_option = sanitize_text_field($_POST["videography-h"]); 
    $photography_service_option = sanitize_text_field($_POST["photography-h"]); 
    $first_couple_name = sanitize_text_field($_POST["first-couple"]); 
    $second_couple_name = sanitize_text_field($_POST["second-couple"]); 
    $phone = sanitize_text_field($_POST["first-couple"]); 
    $preffered_contact_method = sanitize_text_field($_POST["contact-method"]); 
    $we_are = sanitize_text_field($_POST["we-are"]); 
    $wedding_date = sanitize_text_field($_POST["wedding-date"]); 
    $deposit_date = sanitize_text_field($_POST["deposit-date-h"]);                   
    //$id="1";
    

    
     
    
    global $wpdb;
    $table_name = $wpdb->prefix . "wedding_spend_estimate12"; 

    $wpdb->insert($table_name, array(
        'email' => $email,  
        'wedding_type' => $wedding_type,        
        'number_of_adult' => $number_of_adult,
        'number_of_infant' => $number_of_infant, 
        'number_of_children' => $number_of_children,
        'total_guest' => $total_guest, 
        'reception_style' => $reception_style,
        'optional_addon' => $optional_addon, 
        'level_of_style' => $level_of_style,
        'videography_service_option' => $videography_service_option, 
        'photography_service_option' => $photography_service_option,
        'first_couple_name' => $first_couple_name, 
        'second_couple_name' => $second_couple_name,
        'phone' => $phone, 
        'preffered_contact_method' => $preffered_contact_method,
        'we_are' => $we_are, 
        'wedding_date' => $wedding_date,
        'deposit_date' => $deposit_date                             
                        
    ),
    array(
        '%s',
        '%s',              
        '%s',
        '%s',        
        '%s',
        '%s',
        '%s',        
        '%s',
        '%s',        
        '%s',
        '%s',
        '%s',
        '%s',
        '%s',
        '%s',
        '%s',  
        '%s',                                      
        '%s'
    ) //replaced %d with %s - I guess that your description field will hold strings not decimals
    );
}

//And now to connect the  two:  
//if( isset($_POST['nextBtn']) ) wsec_add_new_wpecinsrt();

wsec_add_new_wpecinsrt();

 


?>

