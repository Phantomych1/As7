$(document).ready(function() {

    // T0: Setup
    console.log("jQuery is ready!");

    // T1: Selectors & CSS
    // Selector: ID
    $("#t0").text("T1: Content changed by ID selector.");

    // Selector: Class and CSS
    $(".cls").css("color", "blue");

    // Selector: Tag and HTML
    $(".tag").html("<strong>T1: Content changed by tag selector.</strong>");

    // T2: Visibility Methods
    $("#show").click(function() {
        $("#vis").show(400); 
    });

    $("#hide").click(function() {
        $("#vis").hide(400); 
    });

    $("#tog").click(function() {
        $("#vis").toggle(400); 
    });

    // T3: Fading
    $("#fade").hide(); 

    $("#fin").click(function() {
        $("#fade").fadeIn(600); 
    });

    $("#fout").click(function() {
        $("#fade").fadeOut(600); 
    });

    // T4: Sliding
    $("#slide").hide();

    $("#sdown").click(function() {
        $("#slide").slideDown(600); 
    });

    $("#sup").click(function() {
        $("#slide").slideUp(600); 
    });

    // T5: DOM & Attributes
    let itemCounter = 2;

    $("#add").click(function() {
        $("#list").append("<li>New jQuery Item " + itemCounter++ + "</li>");
    });

    $("#rem").click(function() {
        $("#list li:last").remove();
    });

    $("#attr").click(function() {
        $("#link").attr("href", "https://api.jquery.com/");
        $("#link").text("T5: Changed Link (jQuery API)");
    });

    // T6: Forms
    $("#input").on("keyup", function() {
        $("#val").text($(this).val());
    });
    
    $("#clr").click(function() {
        $("#input").val("");
        $("#val").text("");
    });


    // T8: Single Animation
    $("#single").click(function() {
        $("#anim").animate({
            width: "150px",
            height: "150px",
            left: "50px",
            opacity: 0.5
        }, 800);
    });

    // T9: Sequential Animations
    $("#seq").click(function() {
        $("#anim").animate({left: '+=100px'}, 500) // move right
                  .animate({top: '+=50px'}, 500)   // move down
                  .animate({width: '20px', height: '20px'}, 500) // shrink
                  .animate({left: '0px', top: '0px', width: '50px', height: '50px'}, 500); // return
    });

    // T10: Combined Animation
    $("#comb").click(function() {
        $("#anim").animate({
            width: "200px",
            height: "200px",
            opacity: 0.8,
            borderWidth: "5px"
        }, 1000);
    });

    // Reset button for T8-T10
    $("#reset").click(function() {
        $("#anim").css({
            width: "50px",
            height: "50px",
            left: "0px",
            top: "0px",
            opacity: 1,
            borderWidth: "2px"
        });
    });


    // T11: Mini Project - Image Gallery
    $("#gallery img").click(function() {
        const fullSrc = $(this).data("full");
        
        $("#mainimg").fadeOut(300, function() {
            $(this).attr("src", fullSrc).fadeIn(500);
        });
    });

    $("#slidebtn").click(function() {
        $("#gallery").slideToggle(600);
    });
});