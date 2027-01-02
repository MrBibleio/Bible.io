corrupted_link_send_user_back_through_index_html_page();
function corrupted_link_send_user_back_through_index_html_page() {
    // This is supposed to be the FIRST function that runs in the entire JavaScript file program, because it is 
    // very important and crucial, read notes for more information

    // warning notes (DON'T get hacked through Self-XXS) and recruit developer note (Bible.io Team recruitment)
    const warning_note = sessionStorage.getItem('warning_important')
    console.log(warning_note);
    /** NOTE: This function should be implemented in every JavaScript file EXCEPT for the outer index.js,
     * note there are 2 index.js files, one inside the Front-End-Development folder and one outside of it,
     * which is known as the "outer index.js"
     */

    /** Alright, so essentially, there's some important data that needs to be uploaded onto the user's
     * computer for some essentials parts of the website, I can detect whether that stuff has been uploaded
     * like so, using my simple protocol, if one has been uploaded, then all has been uploaded and vice versa
     * 
     * if the data has not been uploaded, then it will send the user back through the outer index.html file,
     * remember, this is different from the index.html file that exists inside the folder called Front-End-Development.
     * The user will be sent back to go collect that data before they can proceed again normally with the website.
     * 
     * One of the way that this link is technically "corrupted" is if it sends the user to a page other than the outer
     * index.html file first, such as the hall of fame or account page, anything that is NOT the outer index.html file
     */
    if (warning_note) {
        // warning_important has been uploaded, that means the rest of the data has been uploaded too
    } else {
        // warning_important has NOT been uploaded, that means NONE of the data has been uploaded
        window.location.href = "/index.html"; 
        /**IMPORTANT NOTE, there's a different between /index.html and index.html, /index.html is the root folder
         * which is the root directory of the current domain, this is called the "absolute path"
         * while index.html instructs the browser to start looking for the index.html file relative to the 
         * current folder path your are in. And remember I don't want that, I want it to go to the index.html file
         * outside of all the folders, the absolute path, to the root directory of the current domain.
         * 
         * Extra note: if you are running this program directly from your Hard Drive, NOT Local Host!! But your hard
         * drive such as (file://) or C:/ or you run this program without debugging from VSCode, if this function
         * tries to redirect you to the root index.html file, it will crash, because the web address will end
         * up being just /index.html and since there is no domain on the hard drive, it will end up crashing
         */
    }
}
/**First of all if you think I write comments for fun, you are making a huge mistake, these comments are not
 * just for me but I write comments so that if anyone looks at the code in this game, they can understand
 * things that won't come to mind initially, PLEASE READ THE COMMENTS, they explain some of the methods
 * I'm using, and why I am doing what I am doing, no matter how good you are at coding, you willl always
 * forget why you did something a particular way, every good coder, writes good comments, a wise man once said
 * the faintest pen is better than the sharpest memory, and why is that, because even if you write something
 * faintly as long as you know how to read, it is engraved forever and can always be read, but no matter
 * how good your memory is, you always forget it at some point so START WRITING COMMENTS WHEN YOU CODE!!
 */


/**First of all lets take care of the loading page */
window.addEventListener("load", () => {
    /**And YES this actually detect when the page has finished loading */
    // first of all get access to the loader class
    const loader = document.querySelector(".loader");

    if (!loader) {return;} // Prevents errors if the loader doesn't exist

    loader.classList.add("loader-hidden");

    /* we don't want to just remove it from the screen but also remove it from our code too,
    we might not be able to currently see it, but it is in fact still there hiding in the back, 
    so let's deal with that like so */
    loader.addEventListener("transitionend", () => {
        // once the transition has ended we will do
        loader.remove();
        // we removed the loader class, yay!
    })
});

var i_am_a_boy = true;
var i_am_a_girl = false;

// if you get more than this amount wrong in a game, you become a spectator
const max_questions_wrong_in_game = 3;
var spamming_online = JSON.parse(sessionStorage.getItem('spamming_online'));

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
var i_am_a_developer = false;
const big_text = document.getElementById('big-text');
const questions_wrong_text = document.getElementById('wrong-text');
const top_border = 90;
const side_border = 2;

var box_x_pos = 1;
/* Being able to copy and paste text by using HTML is super important, especially when the text is super long,
that's one thing I like about HTML. As well as it's the core foundation to building websites. */
var play_front_page_text = [];

var my_name = "Unknown Player";
var my_country = "America";
var my_points = 0;
var my_highscores = [0, 0, 0, 0];
var level = 1;
var mouseX = 0;
var mouseY = 0;

var type_of_challenge = 1;
var challenge_selector_x_pos = 740;
var challenge_selector_y_pos = 425;

var online = 0;

// games played in player's lifetime, also known as "races"
var games_played = 0;

var recent_games_won = 0;
var recent_games_played = 0;
var store_recent_games_played = [0];
var store_recent_games_won = [0];


/* I'm doing let instead of const because I need to be able to reassign this object, originally
made in play.js and now everytime I update it, I must update it in learn.js, awards.js and account.js, I tried
to prevent that from happening, but alas, I can't, or else, the program will crash in unexpected
cases, remember to update reset_all_data_in_backup_history function() and the 
use_backups_from_history_if_needed() function in learn.js and account.js, 
those are most vital, probably the only function that will need updating when functions
 related to my_history are updated in play.js */
let my_history = {
    games_history: [],
    todays_date: 0,
    todays_month: 0,
    todays_year: 0,
    // backups for points and highscores in case the site doesn't support cookies or blocks cookies
    my_points: 0,
    my_highscores: [0, 0, 0, 0],
    /* 24 hour minutes log for last time online number was changed 0-1439, this helps with preventing
    a user from spamming online and making it inaccurate */
    day_minutes_online_changed_log: 0,
    // seconds spent in learning section of bible.io each day
    seconds_spent: 0,
    
    /* IMPORTANT NOTE: ANYTHING UNDER HERE SHOULD NEVER BE RESET!! DOES NOT GET RESET EVERYDAY!!!!!! */
    awards: 0,
    amount_of_points_needed_to_recieve_an_award: 1000,
    cash_award: 100,
    received_award: false,
    my_record_points: 0,
    my_record_highscores: [0, 0, 0, 0],
};

/** Home page is important, because it tells us whether, we are in the main page of play, or the searching for opponents
 * page, or the game page, or the last page for showing correct answers, scores, and etc. And then we go back all the 
 * way to page 1, if they choose to go back, or page 2, if they choose to play again
 */
var home_page = 1;

var friends = {
    /** It is kind of cool to think that most game data can be managed just from the object, just waiting
     * till the day that I get my own servers and we can start pulling that information into here. A real
     * connected, online, massive, multiplayer, Christian video game!!!
     */
    name: [],
    bibletar: [
    ],
    scroll_y: 0,
    // tells me if they are online are offline
    online: [],
    countries: [],
    points: [],
    // every Bible.io user has a unique code number, it's their Bible.io ID essentially
    unique_code: [],
};
/* Number.MAX_SAFE_INTEGER is a static property in JavaScript that represents the largest integer that can be reliably 
stored and compared without losing precision. Its value is 9,007,199,254,740,991 (2⁵³ - 1). */
var my_unique_code = (Math.floor(Math.random() * Number.MAX_SAFE_INTEGER) + 1);
var data_brokers;


var my_cash = 0;
var my_bibletar_svg = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];

var timer = 0;
var different_second = 0;

var question_I_got_wrong = [];
var randomQuestion = 1;
const question = document.getElementById('question');
const answer1 = document.getElementById('answer1');
const answer2 = document.getElementById('answer2');
const answer3 = document.getElementById('answer3');
const answer4 = document.getElementById('answer4');

const form = document.getElementById('form');
var my_answer = 0;
var correct_answer = 0;
// this_game_points refers to the points I earned a this a specific game
var this_game_points = 0;
var kicked_out = false;
var game_finished = false;

// var players_in_my_game = 4;

const my_game = {
    // online is always equal to 4 here, represents max amount of players in a room, obsolete but sometimes reference in our program
    online: 4,
    everyones_points: [0, 0, 0, 0],
    /** makes the bar graph move, makes it less choppy and more lively (animation wise) */
    everyone_animate_bar_x: [0, 0, 0, 0],
    /** questions_wrong, let's us know how many questions each player in the game has gotten wrong
     * if you get more than max_questions_wrong_in_game, you automatically become a spectator, and it will show on your
     * box as well
     */
    /* first element always represents me, however on the server it isn't, but because I know my 
    spot in the room, whenver I am requesting data I always order it with mine first and everyone else 
    goes in the order it was on the server */
    questions_wrong: [0, 0, 0, 0],
    countries: ["America", "America", "America", "America"],
    everyones_names: ["Guest Player", "Robot Player", "Robot Player", "Robot Player"],
    bibletar: [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],

    /** I receive data from the room on the Bible.io server, people who press go at around the same time will have the
     * same room number, then I fetch their points, bibletars, and other data and place them inside this object,
     * I will also have to push my information into the server
     */
    my_room: 1,
    // tells me my spot which is equivalent to how many people joined before I did, plus 1
    my_spot: 1,
    // amount of people in your room
    num_of_people_in_room: 1,
    /** Amount of time to wait before the game starts, can change depending on how many people
     * have joined your room, there should also be a max wait time of 30 seconds, that way it doesn't
     * keep searching the world for too long if there's no players
     */
    new_game_wait_time: 10,
    // tells me whether my room is closed or open, 1 is true means room is closed, 0 is false means room is still open
    room_closed: 0,


    // server_source: 'https://bible-io-backend-server.onrender.com',
};
var server_source = 'https://bible-io-backend-server.onrender.com';

// gets important data that I need such as inputting data for whether I am a developer
localStorageAndSessionStorageData();
localhostsource_server_if_i_am_a_developer();
function localhostsource_server_if_i_am_a_developer () {
    /**Alright, so essentially what this function does it sets the server_source url to localhost instead
     * of the actual server, because I mean, if I am a developer I will want to use localhost and not drain
     * out the actual server with requests for practice sessions, software editing or data tweaks
     * 
     * IMPORTANT NOTE: if you are a developer set it to true via, inspect, then application, then change the value
     * of i_am_a_developer
     */
    if (i_am_a_developer == true) {
        server_source = 'http://localhost:3000';
    } else {
        // if the person is not a developer do nothing it is already set to the actual server by default
    }
}

var i_got_first_place = true;

var x_bar_divider = 1;
var bar_graph_rendered_loop = 0;

// there are 3 robot players, for each room
var robot_modes = [0, 0, 0];

const sound = new Audio();
sound.src = "./sounds/sound_incorrect.mp3";

const sound_game_over = new Audio();
sound_game_over.src = "./sounds/sound_incorrect_game_over.mp3";

const sound_search_mode = new Audio();
sound_search_mode.src = "./sounds/searching_sound.mp3";

const sound_on_your_marks = new Audio();
sound_on_your_marks.src = "./sounds/on_your_marks_sound.mp3";

const sound_get_set = new Audio();
sound_get_set.src = "./sounds/get_set_sound.mp3";

const sound_go = new Audio();
sound_go.src = "./sounds/go_sound.mp3";

const sound_race_finished_cheering = new Audio();
sound_race_finished_cheering.src = "./sounds/cheering_race_finished.mp3";

const sound_changed_level = new Audio();
sound_changed_level.src = "./sounds/changed_level_sound.mp3";

var img_world_map = new Image();
img_world_map.src = "./images/world_map.svg"; // Set source URL
img_world_map.alt = "world map image";

var img_clock = new Image();
img_clock.src = "./images/clock.svg"
img_clock.alt = "clock"

var img_country = new Image();
img_country.src = "./images/country_America.svg"; // Sets default source url
img_country.alt = "country";

var img_countries = new Image();
img_countries.src = "./images/country_America.svg"; // Sets default source url
img_countries.alt = "country";

/**It is very important to understand the purpose of these arrays. On September 18, 2026. I discovered that
 * you could only use ctx.DrawImage to drop multiple of the same images in a for loop, but once you changed
 * the src link for one of the image, that image would not show up. After rigorous trial and error, I
 * figured out a work around method for it by redeclaring a new object in a function. Changing the src
 * link, and then returning the object and storing it inside an array. That way, all the images would
 * have already loaded and I would be able to draw them onto the canvas. Problem solved!!! Glory be to God!!
 */
var img_countries_sources_game = [];
var img_countries_sources_friends = [];

var img_background_sources = [];
var img_face_sources = [];
var img_shirt_sources = [];
var img_glasses_sources = [];
var img_hats_sources = [];
var img_eyes_sources = [];
var img_eyebrows_sources = [];
var img_noses_sources = [];
var img_mouths_sources = [];
var img_hair_sources = [];
var img_freckles_sources = [];
var img_prevent_bug_sources = [];


var img_racing_flags = new Image();
img_racing_flags.src = "./images/bibleio_racing_flags.svg"; // Set source URL
img_racing_flags.alt = "flag";

var img_friends_star = new Image();
img_friends_star.src = "./images/bibleio_friends_star_logo.svg"; // Set source URL
img_friends_star.alt = "star";

var img_sky = new Image();
img_sky.src = "./images/play_sky_background.svg"; // Set source URL
img_sky.alt = "star";


var img_wrong = new Image();
img_wrong.src = "./images/wrong.svg";
img_wrong.alt = "wrong";



var img_background = new Image();
img_background.src = "./images/background1.svg"; // Set source URL
img_background.alt = "background image";

var img_face = new Image();
img_face.src = "./images/face_men1.svg"; // Set source URL
img_face.alt = "face image";

var img_shirt = new Image();
img_shirt.src = "./images/shirt_men1.svg"; // Set source URL
img_shirt.alt = "shirt image";

var img_glasses = new Image();
img_glasses.src = "./images/glasses_men1.svg"; // Set source URL
img_glasses.alt = "glasses image";

var img_hats = new Image();
img_hats.src = "./images/hats_men1.svg"; // Set source URL
img_hats.alt = "hats image";

var img_eyes = new Image();
img_eyes.src = "./images/eyes1.svg"; // Set source URL
img_eyes.alt = "eyes image";

var img_eyebrows = new Image();
img_eyebrows.src = "./images/eyebrows_men1.svg"; // Set source URL
img_eyebrows.alt = "eyebrows image";

var img_noses = new Image();
img_noses.src = "./images/noses1.svg"; // Set source URL
img_noses.alt = "noses image";

var img_mouths = new Image();
img_mouths.src = "./images/mouths_men1.svg"; // Set source URL
img_mouths.alt = "mouths image";

var img_hair = new Image();
img_hair.src = "./images/hair_men1.svg"; // Set source URL
img_hair.alt = "hair image";

var img_freckles = new Image();
img_freckles.src = "./images/freckles1.svg"; // Set source URL
img_freckles.alt = "freckles image";

/* I've noticed that there is always a bug with the last declared thing which is img_hair, probably
because of the way that I am storing everything, it's sick, but it seems that it causing buggy problems
for img_hair, so I added img_prevent_bug to be the last, and since I never draw img_prevent_bug,
nobody sees this bug, glory be to God, for giving me understanding on how to evade this bug */
var img_prevent_bug = new Image();
img_prevent_bug.src = "./images/hair_men1.svg"; // Set source URL
img_prevent_bug.alt = "prevent bug image";


form.addEventListener('submit', async (e) => {
    // don't let the form submit otherwise the page will reload
    e.preventDefault();
    var my_answer_input = document.getElementById('my-answer').value; 
    if (my_answer_input.toString().length <= 0) {
        // you need to enter something in order to submit an answer
        submitting_empty_input = true;
        return;
    }
    my_answer = my_answer_input;
    form.reset(); 
    check_if_answer_is_correct(my_answer_input);
    choose_Random_Question();
    submitting_empty_input = false;

});

function form_input_answer_by_clicking (answer_entered_html) {
    /** Another way to enter answers instead of using the keyboard but by clicking */
    my_answer = answer_entered_html;
    form.reset(); 
    check_if_answer_is_correct(answer_entered_html);
    choose_Random_Question();
    submitting_empty_input = false;
}

var submitting_empty_input = false;
function you_did_not_enter_a_value () {
    if (submitting_empty_input == false) {
        // don't run the statements below
        return;
    }
     // black shadow add
    ctx.shadowColor = "white";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    const submission_color = 'rgb(255, 0, 0)';
    const submission_message = "ENTER A VALUE!";

    ctx.font = "30px Arial";
    var bolden_text = 6;
    for (let i = 0; i < bolden_text; i++) {
        ctx.strokeStyle = submission_color;
        ctx.strokeText(submission_message, 1230, 500);
        ctx.fillStyle = submission_color;
        ctx.fillText(submission_message, 1230, 500);
    }
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    /* account for the automatic zoom in and zoom out function called
     scale_web_size_based_on_users_pc_or_mobile_width */
    mouseX /= scale;
    mouseY /= scale;
    // This is to counter for where the canvas is actually created on the screen
    mouseX -= side_border;
    mouseY -= top_border;
});

var touching_bibletar = (mouseX > 1149 && mouseX < 1506 && mouseY > 347 && mouseY < 647);
canvas.addEventListener('click', (event) => {
    if (touching_bibletar && home_page == 1) {
        window.location.href = "shop.html";
    }
});

window.addEventListener('wheel', (event) => {
    if (mouseX < 260) {
        friends.scroll_y += event.deltaY;
    }

    /**
    if (event.deltaY > 0) {
         Down
     } else if (event.deltaY < 0) {
         UP
     }
     */
});

/* On most mobile devices, window.screen.width reports the physical/default screen width
rather than the rotated width, this means sometimes window.screen.width doesn't change
when the user rotates their mobile device into portrait or landscape mode, and it always
reports the width of the phone in landscape mode regardless of whether the phone
is in landscape mode or portrait mode. So instead of betting on the fact that most of the time
 it will report it in landscape mode, I check to see when it does and when it doesn't that 
way our automatic scaling and zoom is always accurate. Regardless of the way mobile
developers decide to program their devices 
After TESTING this, I've realized that the steps and protocls I've taken are nearly perfect
however whoever designed mobile devices designed them poorly, which is why my code
fails to work sometimes when it should, well I tried, hey at least landscape mode works fine,
glory be to God!
*/
var landscape_mode;
var previous_screen_width = window.screen.width;
var previous_screen_height = window.screen.height;
var device_automatically_updates_width_and_height;
var device_rotated_times = 0;
if (window.screen.width > window.screen.height) {
    landscape_mode = true;
} else {
    landscape_mode = false;
}
const portraitQuery = window.matchMedia("(orientation: portrait)");
function handle_device_rotation_change_mode (event) {
    // checks whether the device is in landscape mode or portrait mode
    if (event.matches) {
        console.log("You switched your mobile/device into Portrait Mode");
        landscape_mode = false;
    } else {
        console.log("You switched your mobile/device into to Landscape Mode");
        landscape_mode = true;
    }
    // the user changed his or her device into portrait or landscape mode
    /* asynchronously calls function after 0.5 seconds, remember that the delay frequently falls between 
    150ms and 300ms, and can occasionally spike to 500ms if the main thread is busy rendering a 
    complex layout 
    
    Notes:
    orientationchange event often fires the moment the device hardware registers a rotation, before the 
    browser's layout engine has finished recalculating the new viewport dimensions. Because the event 
    fires early, querying window.innerWidth or window.screen.width inside that listener frequently returns
     the old (pre-rotation) dimensions on Android and other mobile devices.*/
    const automatic_zoom_timerId = setTimeout(account_for_delay_in_bad_firing_and_low_rotation_data_info_update_latency, 500);
    /* cancels the scheduled call if I want to
    clearTimeout(automatic_zoom_timerId);
    */
}
function check_if_phone_automatically_updates_screen_width () {
    // checks whether the mobile device updates window.screen.width when the user rotates their device
    if (window.screen.width == previous_screen_width) {
        device_automatically_updates_width_and_height = false;
        console.log("Your mobile device does NOT update window.screen.width when the user rotates their mobile device");
    } else {
        device_automatically_updates_width_and_height = true;
        console.log("Your mobile device updates window.screen.width when the user rotates their mobile device");
    }
}
function account_for_delay_in_bad_firing_and_low_rotation_data_info_update_latency () {
    /* Whoever designed mobile devices tried, but did not do a very good job, it sometimes takes
    time for the info to update, so I am waiting 0.2 seconds before I do my calculations  */
    check_if_phone_automatically_updates_screen_width();
    reset_zoom_data_because_user_switched_mobile_or_device_into_portrait_or_landscape_mode();
    previous_screen_width = window.screen.width;
    previous_screen_height = window.screen.height;
    device_rotated_times += 1;
}
// does it upon the initial loading of the screen
window.addEventListener('load', ()=> handle_device_rotation_change_mode(portraitQuery));
// does it when the user changes the mobile to landscape or portrait
portraitQuery.addEventListener("change", handle_device_rotation_change_mode);


var automatic_mobile_keyboard_pop_up = true;

window.addEventListener('click', (event) => {
    if (home_page == 1) {
        if (mouseY > 574 && mouseY < 635) {
            if (mouseX > 275 && mouseX < 890) {
                for (let i = 0; i < my_highscores.length; i++) {
                    const spacing_between_level_boxes = 150;
                    var levels_width = 110;
                    if (mouseX > (300 + (i * spacing_between_level_boxes)) && mouseX < (300 + levels_width + (i*spacing_between_level_boxes))) {
                        level = (i+1);
                        /* pause sound and reset it to the start (sometimes a previous one is still in session),
                        so I have to pause it in order for sound_changed_level.play to play it again */
                        sound_changed_level.pause();
                        sound_changed_level.currentTime = 0;
                        sound_changed_level.play();
                    }
                }
            }
        }
    }
    if (home_page == 3) {
        const time_alloted_for_each_game = 60;
        if ((time_alloted_for_each_game - timer) <= 60 && (time_alloted_for_each_game - timer) >= 1) {
            // if inside the input is pressed, set it to true or else false
            if (mouseX >= 1246 && mouseX <= 1449 && mouseY >= 510 && mouseY <= 634) {
                // turns on mobile keyboard
                automatic_mobile_keyboard_pop_up = true;
            } else {
                // turns off mobile keyboard
                set_mobile_keyboard_to_off();
            }
        } 
    }
})

function set_mobile_keyboard_to_off() {
    // called from HTML file as well as JavaScript file namely, play.html and play.js
    const time_alloted_for_each_game = 60;
    // don't erase these extra constraints because it's also called from HTML and the constraints aren't there
    if ((time_alloted_for_each_game - timer) <= 60 && (time_alloted_for_each_game - timer) >= 1) {
        automatic_mobile_keyboard_pop_up = false;
    }
}

/* I'm not using this stuff anymore because we only have 1 server url, and it's causing more problems that solutions
// won't work if you are running your code on file://
const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
// use .host instead if running code on file://
// added ? mark, it's safer just in case server_source is completely undefined or null
const host = server_source?.split("https://")[1] || server_source?.split("http://")[1] || window.location.host;
// dynamically builds a client to server url for the websocket
const server_url = `${protocol}//${host}`
*/
const server_url = server_source;
let socket = null;

var failed_attempts_to_open_new_web_socket_connection = 0;
function connect_to_a_new_web_socket () {
    /* the web sockets are only used for the live game, so in game data edits, that really the only place that I need them
    another thing I need to remind you about is that it isn't even smart to replace all HTTP responses with WebSockets,
    web sockets are really good especially if you have to update information a lot within a short period */
    function close_old_web_socket_connection () {
        if (socket) {
            // only close the old socket connection if the old one exists
            try {
                socket.close(1000, "work complete");
            } catch (error) {

            }
        }
    }
    // before you connect to a web socket connection close the old one if it exists
    close_old_web_socket_connection();

    // guard against opening a duplicate active socket
    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
        return socket;
    }

    // opens a persistent, two-way WebSocket connection from client to server using a prebuilt URL
    const nextSocket = new WebSocket(server_url);

    nextSocket.addEventListener("open", () => {
        console.log("Connected");
        console.log(socket);
    });

    nextSocket.addEventListener("message", (event) => {
        try {
            const server_message = JSON.parse(event.data);
            const data = server_message;
            console.log("Message from Server:", server_message);

            online = data.online;
            if (home_page == 3) {
                var my_room = (my_game.my_room - 1);
                var my_spot = (my_game.my_spot - 1);
                // set counter to 1 so it's not changing my score
                var counter = 1;
                for (let i = 0; i < 4; i++) {
                    if (i !== my_spot) {
                        /* copy everyone's points and amount of questions wrong except my score and my # questions wrong 
                        into our game object           
                        */
                    my_game.everyones_points[counter] = data.points[i];
                    my_game.questions_wrong[counter] = data.questions_wrong[i];
                        counter += 1;
                    }
                }
            }
        } catch (error) {
            console.log("Error with receiving web socket message", error);
        }
    });

    nextSocket.addEventListener("close", (event) => {
        if (failed_attempts_to_open_new_web_socket_connection > 100) {
            return;
        }
        // whenver the websocket connection closes we open a new connection
        console.log("Disconnected: ", event.code, event.reason);
        console.log("Opening a new web socket connection:");
        connect_to_a_new_web_socket();
        /* you might not think this should be here, but I've checked the console.log on inspect so 
        I know that is should be here */
        failed_attempts_to_open_new_web_socket_connection += 1;
    });

    socket = nextSocket;
    return socket;
}


function change_type_of_challenge(type_of_challenge_html) {
    type_of_challenge = type_of_challenge_html;
}

function store_most_recent_games_won_and_played_in_array () {
    /** Important Notes:
     * It is essential and important that you remember, you push to the end and delete from the front,
     * otherwise it won't even be recent anymore, if you push and delete fromt he same side, nothing will
     * be recent, I'm not sure how to explain that, I think it's sort of just common sense
     */
    // maximum amount of information we'll store in the arrays
    const max_amount_of_storage = 300;
    
    store_recent_games_played.push(1);

    if (i_got_first_place == true) {
        store_recent_games_won.push(1);
    } else {
        store_recent_games_won.push(0);
    }

    // get rid of the first elements if you are storing too much information
    while (store_recent_games_played.length > max_amount_of_storage) {
        store_recent_games_played.splice(0, 1);
    }
    while (store_recent_games_won.length > max_amount_of_storage) {
        store_recent_games_won.splice(0, 1);
    }
}

function check_if_I_got_first_place () {
    // check if I got first place in the game
    for (let i = 1; i < my_game.online; i++) {
        if (this_game_points <= my_game.everyones_points[i]) {
            i_got_first_place = false;
        }
    }

    if (i_got_first_place == true) {
        /** I have to reset it again here to 10, because the other declaration only does it once
         * the button continue has been pressed, and I need it to show the correct bonus money
         * for the alert, which happens before the continue button is pressed
         */
        bonus_money = 10;
    }
}

function store_data_for_games_history () {
    var history_data = "";
    var history_parts_names = [];
    var history_parts_points = [];
    for (let i = 0; i < global_scope_players_places_organized.length; i++) {
        history_parts_names.push(my_game.everyones_names[global_scope_players_places_organized[i]]);
        history_parts_points.push(Math.round(my_game.everyones_points[global_scope_players_places_organized[i]]));
    }

    var history_num_of_names_displayed;
    if (my_game.num_of_people_in_room <= 1 || my_game.num_of_people_in_room == undefined) {
        history_num_of_names_displayed = 4;
    } else {
        history_num_of_names_displayed = my_game.num_of_people_in_room;
    }
    // just in case, although shouldn't be a problem though
    history_num_of_names_displayed = Math.min(history_parts_names.length, history_num_of_names_displayed);

    // only displays people who were present in match, won't display "Unknown Player: 0"
    for (let i = 0; i < history_num_of_names_displayed; i++) {
        history_data += history_parts_names[i] + ": " + history_parts_points[i];
        // if it's not the last piece of data to add then add the comma at the end
        if (i !== (history_num_of_names_displayed - 1)) {
            history_data += ", ";
        }
    }
    /* old version
     history_data = history_parts_names[0] + ": " +  history_parts_points[0] + ",  " + history_parts_names[1] + ": " +  history_parts_points[1] + ",  " + history_parts_names[2] + ": " +  history_parts_points[2] + ",  " + history_parts_names[3] + ": " +  history_parts_points[3];
    */
     return history_data;
}

function put_game_history_data_into_table (index) {
    const tableBody = document.querySelector("#table-history-design tbody")
    // Create and append a new row (-1 adds it to the end, and 0 adds it to the top)
    const tr = tableBody.insertRow(0);
    // Create and append new cells to that row
    const cell1 = tr.insertCell(0);
    const cell2 = tr.insertCell(1);
    const cell3 = tr.insertCell(2);
    const cell4 = tr.insertCell(3);
    const cell5 = tr.insertCell(4);
    const cell6 = tr.insertCell(5);
    const cell7 = tr.insertCell(6);
    // Add text to the cells
    cell1.textContent = (index + 1);
    cell2.textContent = my_history.games_history[index][0];
    cell3.textContent = my_history.games_history[index][1];
    cell4.textContent = my_history.games_history[index][2];
    cell5.textContent = my_history.games_history[index][3];
    cell6.textContent = my_history.games_history[index][4];
    cell7.textContent = my_history.games_history[index][5];
}

function format_colors_properly_for_history_game_logs() {
    // format colors properly
    const tableBody = document.querySelectorAll("#table-history-design tbody td");
    const cells_in_each_row = 7;
    tableBody.forEach((td, index)=> {
        if (index % cells_in_each_row == 0) {
            // num
        }
        if (index % cells_in_each_row == 1) {
            // result
            if (td.textContent == "Defeat") {
                // red for defeat
                td.style.backgroundColor = 'rgb(209, 0, 0)';
            } else {
                // green for victory
                td.style.backgroundColor = 'rgb(3, 197, 0)';
            }
        }
        if (index % cells_in_each_row == 2) {
            // names & scores
        }
        if (index % cells_in_each_row == 3) {
            // level played
            if (td.textContent == 1) {
                td.style.backgroundColor = 'rgb(0, 255, 17)';
            } else if (td.textContent == 2) {
                td.style.backgroundColor = 'rgb(255, 238, 0)';
            } else if (td.textContent == 3) {
                td.style.backgroundColor = 'rgb(255, 8, 0)';
            }
        }
        if (index % cells_in_each_row == 4) {
            // # Players
            if (td.textContent <= 1) {
                td.style.backgroundColor = 'rgb(255, 255, 0)';
            } else {
                td.style.backgroundColor = 'rgb(0, 255, 60)';
            }
        }
        if (index % cells_in_each_row == 5) {
            // # questions I got wrong
            // if (td.textContent == 0) {
            //     td.style.backgroundColor = 'rgb(0, 255, 13)';
            // } else if (td.textContent == 1) {
            //     td.style.backgroundColor = 'rgb(119, 255, 0)';
            // }
            // else if (td.textContent == 2) {
            //     td.style.backgroundColor = 'rgb(255, 255, 0)';
            // }
            // else if (td.textContent == 3) {
            //     td.style.backgroundColor = 'rgb(255, 221, 0)';
            // }
            // else if (td.textContent == 4) {
            //     td.style.backgroundColor = 'rgb(255, 145, 0)';
            // }
            // else if (td.textContent == 5) {
            //     td.style.backgroundColor = 'rgb(255, 0, 0)';
            // }

            if (td.textContent == 0) {
                td.style.backgroundColor = 'rgb(0, 255, 13)';
            } else if (td.textContent == 1) {
                td.style.backgroundColor = 'rgb(242, 255, 0)';
            }
            else if (td.textContent == 2) {
                td.style.backgroundColor = 'rgb(255, 200, 0)';
            }
            else if (td.textContent == 3) {
                td.style.backgroundColor = 'rgb(255, 0, 0)';
            } else {
                // obsolete but just in case
                td.style.backgroundColor = 'rgb(255, 0, 0)';
            }
        }
    })

    const tableBody_again = document.querySelectorAll("#table-history-design tbody tr");
    const odd_row_color = 'rgb(244, 244, 244)';
    const even_row_color = 'rgb(203, 203, 203)';
    tableBody_again.forEach((tr, index)=> {
        if (index % 2 == 0) {
            // num
            tr.style.backgroundColor = even_row_color;
        } else {
            tr.style.backgroundColor = odd_row_color;
        }
    })
}

place_games_history_data_into_table_and_format_properly();
function place_games_history_data_into_table_and_format_properly() {
    for (let i = 0; i < my_history.games_history.length; i++) {
        put_game_history_data_into_table(i);
    }
    format_colors_properly_for_history_game_logs();
}

function update_Data_And_Continue_Game() {
    timer = 1;
    games_played += 1;

    check_if_data_in_backup_history_needs_to_be_reset();

    store_most_recent_games_won_and_played_in_array();

    // update my highscore for the level
    if (this_game_points > my_highscores[level - 1]) {
        // if I beat my highscore then don't forget to give me extra cash
        my_highscores[level - 1] = this_game_points;
        my_cash += 5;
        /** I don't think I want to tell the user that they got 5 dollars for beating their highscore
         * or else they'll start abusing the game
         */
        bonus_money = 5;
    } else {
        my_cash += 1;
    }

    const games_history_data = store_data_for_games_history();

    // if I got first place in the game, I get extra cash
    if (i_got_first_place == true) {
        my_cash += 10;
        bonus_money = 10;
        my_history.games_history.push(["Victory", games_history_data, level, my_game.num_of_people_in_room, my_game.questions_wrong[0], my_game.everyones_points[0]])
    } else {
        my_history.games_history.push(["Defeat", games_history_data, level, my_game.num_of_people_in_room, my_game.questions_wrong[0], my_game.everyones_points[0]])
    }

    // updates my total points
    my_points += this_game_points;
    /* check to see if the user has received an award right after they've earned a point(s) and 
    before my_history.received_award is set to true */
    check_if_eligible_for_an_award();
    // back up points, check if the variable exists first
    if (my_history.my_points !== undefined) {
        my_history.my_points += this_game_points;
    }
    // back up highscores on all levels, check if the variable exists first
    if (my_history.my_highscores !== undefined) {
        for (let i = 0; i < my_highscores.length; i++) {
            if (my_history.my_highscores[i] < my_highscores[i]) {
                my_history.my_highscores[i] = my_highscores[i];
            }
        }
    }
    // awards check
    if (my_history.received_award !== undefined && my_history.amount_of_points_needed_to_recieve_an_award !== undefined) {
        if (my_history.received_award == false && my_points >= my_history.amount_of_points_needed_to_recieve_an_award) {
            if (my_history.awards !== undefined) {
                my_history.awards += 1;
            }
            if (my_history.cash_award !== undefined) {
                my_cash += my_history.cash_award;
            }
            if (my_history.received_award !== undefined) {
                my_history.received_award = true;
            }
        }
    }
    if (my_history.my_record_points !== undefined) {
        if (my_points > my_history.my_record_points) {
            my_history.my_record_points = my_points;
        }
    }
    if (my_history.my_record_highscores !== undefined) {
        for (let i = 0; i < my_highscores.length; i++) {
            if (my_history.my_record_highscores[i] !== undefined) {
                if (my_highscores[i] > my_history.my_record_highscores[i]) {
                    my_history.my_record_highscores[i] = my_highscores[i];
                }
            }
        }
    }

    // save all data to local storage
    save_Data_to_Local_or_Session_Storage();


    erase_bibletar_objects_from_my_array();
    // set home page back to main screen
    home_page = 1;

    // send my data to the hall_of_fame_section of the Bible.io Server
    makePost_or_Patch_Request_hall_of_fame();

    // free up log memory
    console.clear();
    console.warn("The console was cleared to free up memory space");

    // update games history log
    put_game_history_data_into_table((my_history.games_history.length) - 1);
    format_colors_properly_for_history_game_logs();

}

async function makePost_or_Patch_Request_hall_of_fame() {
    /** Upon finishing the game, if save & continue is pressed this will Send the Bible.io Server data
     *  for the hall of fame including my points, name
     * country, and bibletar, now I might be on the hall of fame
     * 
     * as well as the user's digital foot print for the Bible.io data broker, we do NOT actually sell
     * anyone's information, it's just to help the friends board work properly */
    
    /** MORE IMPORTANT NOTES:
     * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
     * max every 3 seconds
     */
    const url = server_source;
    
    
    /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
    you can have as many elements as you want that are necessary, but remember if you are not changing the amount
    of people online or requesting to clean up the room, player's room must come first, then player's spot, 
    and then all other additional information, */
    const req_data = ["hall_of_fame", my_country, my_name, my_points, my_bibletar_svg, my_unique_code];
    
    try {
        const response = await fetch(url, {
        method: 'PATCH', // Specify the HTTP method
        headers: {
            'Content-Type': 'application/json' // Inform the server about the data format
        },
        body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
        });
        
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }
        
        const data = await response.json(); // Parse the JSON response from the server
        console.log(data);
        online = data.online;
        /* I don't know why, but for some reason, data.online cannot be accessed 
        in the hall of fame patch request call */
        // online = data.online;
    } catch (error) {
        console.error('Error making PATCH request:', error.message);
        online = 0; // helps user know that there is a connection issue and they are playing offline now
    }
}


async function makeA_Patch_Request_figure_out_how_many_people_are_online() {
  /** This function is used to retrieve figure out how many people are online, it was ORIGINALLY
   * A GET REQUEST, but it was consuming too much overhead and bandwidth, and I was barely even
   * using any of the data I sent back over the internet
   */
  const url = server_source;

    /* don't write "online" or else the server will attempt to add to the online based off of our code
    write, "get_online" instead */
    const req_data = ["get_online"];

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    // console.log('Data received:', data.bibletar);
    console.log("Date Received: " , data);
    online = data.online;
    data_brokers = data.data_brokers;
    update_friends_data_using_data_broker_data();
    // need to save everyone's digital footprint
    save_Data_to_Local_or_Session_Storage();
    /** I have to put this function in here, that way I am actually waiting until I get the online number
     * before I proceed with the measures and calculations, that's what await means, it pauses any other 
     * code inside the function until it receives a response that is what response.ok does, I mean apart
     * from it failing due to network failure with fetch already does on it's own, it also fails if there
     * is a server error represented by a http status of 500-599 and a client error of 400-499
     */
    online_measures_and_rules();
    // the web socket connection is called once a successful connection to the server via http response has been made
    connect_to_a_new_web_socket();
  } catch (error) {
    console.error('Error making PATCH request:', error);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }


}

async function makePost_or_Patch_Request_online() {
  /** increment online players by 1 */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["online", 1];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);
    online = data.online;
  } catch (error) {
    console.error('Error making PATCH request:', error.message);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }
}

function allowed_to_increment_online_if_the_user_is_not_spamming() {
    /** It's easy to repress the play buttton in the header multiple times and spam increment the online num, 
     * my job is to prevent that from happening
     */
    makePost_or_Patch_Request_online();
    convert_minutes_log_to_day_minutes_and_store_in_my_history();
    spamming_online = 1;
    try {
        sessionStorage.setItem('spamming_online', JSON.stringify(spamming_online));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
}

function reset_spamming_online_to_false () {
    /** Sometimes the server might shutdown randomly or just disconnect, that way if you've been
     * on the website for sometime, and you repress on play again the online number will increment
     * because whenever the server shutdown or is down, the online number gets set back to 0 by default
     */
    spamming_online = 0;
    try {
        sessionStorage.setItem('spamming_online', JSON.stringify(spamming_online));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
}


function online_measures_and_rules () {
    check_minutes_logs_for_sophisticated_spamming_check();
    if (spamming_online !== undefined) {
        // if the variable has a value
        if (online > 0) {
            if (spamming_online == 0 || spamming_online < 0) {
                allowed_to_increment_online_if_the_user_is_not_spamming();
            } else {
                // the user is spamming the online number, 0 represents false, 1 represents true
            }
        } else {
            allowed_to_increment_online_if_the_user_is_not_spamming();
        }
    } else {
        allowed_to_increment_online_if_the_user_is_not_spamming();
    }
}

function check_minutes_logs_for_sophisticated_spamming_check () {
    // this helps to keep the online display as accurate as possible
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const current_day_minutes_log = ((hours * 60) + (minutes));


    /* if 30 minutes has gone between now and the last time you changed online, then the user is probably NOT spamming */
    const qualified_minutes_difference = 30;

    if (current_day_minutes_log >= (my_history.day_minutes_online_changed_log + qualified_minutes_difference)) {
        // the user is NOT spamming
        spamming_online = 0;
    } else {
        // the user is spamming
        spamming_online = 1;
    }

    try {
        sessionStorage.setItem('spamming_online', JSON.stringify(spamming_online));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
}
function convert_minutes_log_to_day_minutes_and_store_in_my_history () {
    if (data_has_been_retrieved_from_local_and_session_storage == false) {
        /* this function can only run once all the data from local storage has been retrieved otherwise the
        data in local storage will become corrupted since we are saving data from our variables to local storage in this
        function even though the correct data in those variable has not yet been retrieved, meaning that we will be 
        saving incorrect data to local storage */
        return;
    }
    // this should only happen when the user sends a requests to the server to change the online count
    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    if (my_history.day_minutes_online_changed_log !== undefined) {
        my_history.day_minutes_online_changed_log = ((hours * 60) + (minutes));
    }

    save_Data_to_Local_or_Session_Storage();
}




function randomRobotModes() {
    /** I scrapped rounding points, that's done in the final display of the text. This upgrade actually
     * benefits the game and increases a gives a higher probability of different possibilities
     * and outcomes, yay!!!
     */

    /** The higher the variable play_easier, the easier it is to beat the robot players, this variable
     * controls their difficulty level, I think 13 is the sweet spot
     */
    const play_easier = 13;
    // each level, robot players get slower
    const robot_game_mode = play_easier * level;
    if (level == 1) {
        // robot_modes[0] = ((Math.floor(Math.random() * 5) + 1)/10);
        // robot_modes[1] = ((Math.floor(Math.random() * 5) + 1)/10);
        // robot_modes[2] = ((Math.floor(Math.random() * 5) + 1)/10);
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    } else if (level == 2) {
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    } else if (level == 3) {
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    } else if (level == 4) {
        robot_modes[0] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[1] = (((Math.random() * 5) + 1)/robot_game_mode);
        robot_modes[2] = (((Math.random() * 5) + 1)/robot_game_mode);
    }

    
    function randomRobotBibletars() {
        // console.log("hello")
        for (let i = 1; i < my_game.online; i++) {
            for (let j = 0; j < my_game.bibletar[i].length; j++) {
                if (j == 0) {
                    // male or female
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *2) + 1);
                }
                if (j == 1) {
                    // background
                    my_game.bibletar[i][j] = 0;
                }
                if (j == 2) {
                    // face
                    my_game.bibletar[i][j] = 0;
                }
                if (j == 3) {
                    // shirt 
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *7) + 1);
                }
                if (j == 4) {
                    // glasses
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *3) + 1);
                }
                if (j == 5) {
                    // hats
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *3) + 1);
                }
                if (j == 6) {
                    // eyes
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *20) + 1);
                }
                if (j == 7) {
                    // eyebrows
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *5) + 1);
                }
                if (j == 8) {
                    // noses
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *12) + 1);
                }
                if (j == 9) {
                    // mouths
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *12) + 1);
                }
                if (j == 10) {
                    // hair
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *60) + 1);
                }
                if (j == 11) {
                    // freckles
                    my_game.bibletar[i][j] = (Math.floor(Math.random() *9) + 1);
                }
            }
        }
    }
    function put_robots_data_and_info_back_into_game_object () {
        /** Controls names, countries, and other data for Robot players, replaces the data in the game object
         * each game, obviously because this function is in randomRobotModes() which is only
         *  called when no one is online, so, all this stuff only happens when you're the only one online
         */
        var robot_numbers = [];
        const starting_number = 200;
        const ending_number = 10000;

        for (let i = 0; i < 3; i++) {
            robot_numbers.push(Math.round((Math.random() * ending_number) + starting_number));
        }

        for (let i = 1; i < 4; i++) {
            my_game.countries[i] = "America";
            my_game.everyones_names[i] = ("Robot " + robot_numbers[i - 1].toString());
            my_game.questions_wrong[i] = 0;

        }
    }
    randomRobotBibletars();
    put_robots_data_and_info_back_into_game_object();
}

/** Needs to happen at the start, key to helping with display of friends */
erase_bibletar_objects_from_my_array();
function erase_bibletar_objects_from_my_array () {
    /** It is important to note that in JavaScript, once you have erased all ways to access a specific
     * object, the object itself gets deleted. And that is the only way to delete the object itself.
     * If you try to use the declaration delete on an object, it will only delete the specific reference,
     * not the object itself
     */
    img_background_sources.length = 0;
    img_face_sources.length = 0;
    img_shirt_sources.length = 0;
    img_glasses_sources.length = 0;
    img_hats_sources.length = 0;
    img_eyes_sources.length = 0;
    img_eyebrows_sources.length = 0;
    img_noses_sources.length = 0;
    img_mouths_sources.length = 0;
    img_hair_sources.length = 0;
    img_freckles_sources.length = 0;
    img_prevent_bug_sources.length = 0;
}

async function makeA_Patch_Request_entered_waiting_room_data() {
    /* is called only once upon the FIRST TIME YOU ENTERED THE ROOM! Figures out which room I'm in as well as 
    my spot too, this was ORIGINALLY a GET REQUEST, but I changed it to a PATCH requeste because
    the GET REQUEST is taking too much overhead and bandwidth and takes too long to respond, and the
    data here is crucial for subsequent function calls in the waiting room. As soon as I click the 
    go button I need to know ASAP which room I'm in, an delay can cause wrong information to be passed
    across the internet and cause rooms to be jambled and set up with the wrong people inside */
  
  const url = server_source;

  // get the room number as quickly as possible CRUCIAL DATA
  var req_data = ["get_room_ASAP"];

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    
    // console.log(data);
    // can leave this, after all, I want the amount of people online to always be accurate
    online = data.online;

    if (level == 1) {
        my_game.my_room = data.room_level1;
    } else if (level == 2) {
        my_game.my_room = data.room_level2;
    } else if (level == 3) {
        my_game.my_room = data.room_level3;
    } else if (level == 4) {
        my_game.my_room = data.room_level4;
    }
    var my_room = (my_game.my_room - 1);
    my_game.my_spot = (data.amount_of_people_in_room[my_room] + 1);

    my_game.room_closed = data.closed_rooms[my_room];

    makePost_or_Patch_Request_waiting_room_edits();
    
    
  } catch (error) {
    console.error('Error making PATCH request:', error);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }

  console.log("If there was no error in the PATCH request, the game should be fully prepared and all data should have by this time already been retrieved! Please note that this does NOT mean that the request was successful, it just means that the fetch has ended");
  game_is_prepared = true;
}


async function makePost_or_Patch_Request_waiting_room_edits() {
  /** edits data for waiting room upon joining, send your info to the Bible.io Server, such as name, country,
   * bibletar, and amoount of people in your room, also sets max wait time in waiting room too
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  var req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "names", my_name, "countries", my_country, "bibletars", my_bibletar_svg, "amount_of_people_in_room", my_game.my_spot];
    
    var seconds_to_wait_in_room = 10;
    if (online >= 10) {
        /** If there's lots of people online then I will wait extra maximum wait time to  try and connect with them */
        seconds_to_wait_in_room = 30;
    } else if (online >= 2) {
        /** If there's people online apart from me, then I want to wait to have an extra maximum wait time to 
         * try and connect with them */
        seconds_to_wait_in_room = 20;
    } else {
        /** If I'm the only one online, there's not point of waiting a long time to connect, because there's
         * nobody to connect with
         */
        seconds_to_wait_in_room = 6;
    }

    req_data.push("new_game_wait_time");
    req_data.push(seconds_to_wait_in_room);

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);
    online = data.online;
    
    


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }
}

function delete_countries_and_bibletars () {
    // sets the array to a length of zero, deletes old data
    img_countries_sources_game.length = 0;
    img_countries_sources_friends.length = 0;
    erase_bibletar_objects_from_my_array();
}

var game_is_prepared = false;
/* Before Tuesday, December 22, 2026, Bible.io organized players for the entire live game as, the user on top
and their opponents in order that they joined at the bottom, but as of December 22, 2026, things changed,
we are no longer doing that, and instead, players are organized continously in the game as whoever has the
most points, this makes the game look really cool and stimulating, before we used i * y_bibletars_spacing
but now we're doing move_players_places_up_and_down[i] * y_bibletars_box_spacing */
var move_players_places_up_and_down = [0, 1, 2, 3];
var live_places_organized = [];
var live_points_recreated = [];
function prepare_the_game () {
    failed_attempts_to_open_new_web_socket_connection = 0;
    /* the game is not prepared until makeA_Patch_Request_entered_waiting_room_data has finished 
    receiving all it's data, until then, acting on any information can cause bugs and problems, they're
    hard to notice sometimes, but believe me, they are there, the most important bug would be that
    my_game.room_closed wouldn't be accurate, and we might start a game early, because the only time
    that variable is updated is in that entered_waiting_room_data function */
    game_is_prepared = false;
    print_corrupted_image_alert = 0;
    submitting_empty_input = false;
    // default set to 1
    my_game.num_of_people_in_room = 1;
    var img_country_svg = "./images/country_" + my_country + ".svg";
    img_country.src = img_country_svg;
    reset_size_of_world_coordinates();
    add_you_got_nothing_wrong = true;
    i_got_first_place = true;
    bonus_money = 0;
    show_accomplishment = true;
    timer = 0;
    this_game_points = 0;
    my_game.countries[0] = my_country;
    my_game.everyones_names[0] = my_name;
    kicked_out = false;
    game_finished = false;
    questions_wrong_text.textContent = ``;
    // resets it each game
    question_I_got_wrong = [];
    my_game.questions_wrong[0] = 0;
    
    for (let i = 0; i < my_game.everyones_points.length; i++) {
        // reset everyone's points
        my_game.everyones_points[i] = 0;
        my_game.everyone_animate_bar_x[i] = 0;
    }
    
    home_page = 2;
    
    x_bar_divider = 1;
    already_sent_back = false;
    sent_back_times = 0;
    bar_graph_rendered_loop = 0;
    play_front_page_text[0] = 0;

    move_players_places_up_and_down.length = 0;
    live_places_organized.length = 0;
    live_points_recreated.length = 0;
    // has to happen before game starts or else the script will crash
    while (move_players_places_up_and_down.length < 4) { 
        move_players_places_up_and_down.push(move_players_places_up_and_down.length);
        live_places_organized.push(live_places_organized.length);
        live_points_recreated.push(0);
    }

    
    delete_countries_and_bibletars();
    
    // sets bibletar for my_game object to my_bibletar_svg
    for (let i = 0; i < my_game.bibletar[0].length; i++) {
        my_game.bibletar[0][i] = my_bibletar_svg[i];
    }
    
    if (type_of_challenge !== 3) {
        makeA_Patch_Request_entered_waiting_room_data();            
    } else {
        // type of challenge equals 3 - Computer Battle
        game_is_prepared = true;
        startGame();
    }
    
}
function startGame() {
    choose_Random_Question();
    print_corrupted_image_alert = 0;
    audience_already_clapped = false;
    delete_countries_and_bibletars();
    home_page = 3;
    
    if (my_game.num_of_people_in_room <= 1) {
        randomRobotModes();
    }

    timer = -6;
}

function wipeOutEntireScreen() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    if (home_page !== 1) {
        // When I keep erasing and rewriting it, I can't copy and paste the text
        big_text.innerText = '';
    }
}

function save_Data_to_Local_or_Session_Storage() {
    if (corrupted_data == true) {
        /* if the data has been corrupted, I can't save it again, or else me deleting the item from local
        storage becomes futile, the deeper and explained reason why I can't save it again is because
        I've just loaded the data into the object already meaning that even though I removed the
        item from local storage I would be resaving the corrupted data in my object back into
        localstorage again making the intial deletion futile and worthless!! */
        return;
    }
    /**IMPORTANT!!!!! Only call this function when there is new data that needs to be saved */

    /**Since my_points and my_highscore are not strings, we must first of all convert them to
     * strings because local storage and session storage can only store data as strings
     * 
     * To store arrays, objects, or integers as strings, we must first of all convert
     * them into a JSON string, when we want to read them we must convert them back (parse).
     */

    /**An another important note:
     * Why are we not storing points or highscores locally, well because then they'll never 
     * reset, unless we actually clear the local storage like so
     * localStorage.removeItem('my_name'); or localStorage.removeItem('my_points')
     * but we won't want to do that. Local Storage stores indefinitely, sessionStorage however
     * only stores it while the tab is still open, so if you close the tab, then points for the day
     * should reset. I just realized wait a second, my highscore should also be stored indefinitely,
     * but well change it to local storage once, the levels work properly
     */

    /**Don't save stuff that don't need to be saved in this section, for example, I don't
     * edit my bibletar in the play section of Bible.io, so why would I need to save that here,
     */

    /* If you don't know what the code below does use this as a reference:
    https://youtu.be/rGYoWJ398lI?si=RC4i8SWUHxv-9cTV
        */
    function setCookieUntilEndOfDay(name, value) {
        const now = new Date();

        // Create a date object set to 11:59:59 PM of the current day
        const endOfDay = new Date (
            now.getFullYear(),
            now.getMonth(),
            now.getDate(),
            23, 59, 59
        );

        // Format the date to the required UTC string
        const expires = "expires=" + endOfDay.toUTCString();
        document.cookie = name + "=" + value + ";" + expires;
    }

    // going to store these cookies until the end of the day, cookies don't work on localhost
    setCookieUntilEndOfDay("my_points", encodeURIComponent(JSON.stringify(my_points)));
    setCookieUntilEndOfDay("my_highscores", encodeURIComponent(JSON.stringify(my_highscores)));

    
    try {
        localStorage.setItem('games_played', JSON.stringify(games_played));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
    try {
        localStorage.setItem('store_recent_games_played', JSON.stringify(store_recent_games_played));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
    try {
        localStorage.setItem('store_recent_games_won', JSON.stringify(store_recent_games_won));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
    try {
        localStorage.setItem('my_history', JSON.stringify(my_history));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
    try {
        localStorage.setItem('my_cash', JSON.stringify(my_cash));
    } catch (error) {
        console.error("Failed to save this text to sessionStorage:", error);
    }
    try {
        localStorage.setItem('friends', JSON.stringify(friends));
    } catch (error) {
        console.error("Failed to save this text to localStorage:", error);
    }
    try {
        localStorage.setItem('my_unique_code', JSON.stringify(my_unique_code));
    } catch (error) {
        console.error("Failed to save this text to localStorage:", error);
    }
    try {
        localStorage.setItem('data_brokers', JSON.stringify(data_brokers));
    } catch (error) {
        console.error("Failed to save this text to localStorage:", error);
    }

}

var data_has_been_retrieved_from_local_and_session_storage = false;
localStorageAndSessionStorageData();
/* this function is ONLY used in play.js and should only be called after all data has been retrieved from local & session
storage */
makeA_Patch_Request_figure_out_how_many_people_are_online();
function localStorageAndSessionStorageData () {

    /* If you don't know what these 4 lines of code, here's a reference
    https://youtu.be/8tL5P-RtAH0?si=Ezf5reG8uux_d8bY
     */
    var cookies = document.cookie
    .split(';')
    .map(cookie => cookie.split('='))
    .reduce((accumulator, [key, value]) => ({ ...accumulator, [key.trim()]: decodeURIComponent(value) }), {});


    /** I use this function to read out my local and Session Storage Data, (get it) */
    const savedName = localStorage.getItem('my_name');
    
    /* if the cookies exist, then parse them, if not then don't
     if I parse cookies that don't exist it will crash the program because this is a syntax error 
     
     note: instead of having constants I have variables, because I need to be able to reassign them in this case since 
     they are cookies and the need to be parsed that is if they even exist */
    var savedHighscores = cookies.my_highscores;
    var savedPoints = cookies.my_points;
    if (savedHighscores) {
        savedHighscores = JSON.parse(savedHighscores);
    }
    if (savedPoints) {
        savedPoints = JSON.parse(savedPoints);
    }

    const saved_bibletar_svg = JSON.parse(localStorage.getItem('my_bibletar_svg'));
    const saved_cash = JSON.parse(localStorage.getItem('my_cash'));
    const saved_country = localStorage.getItem('my_country');
    const saved_games_played = JSON.parse(localStorage.getItem("games_played"));
    const saved_recent_games_played = JSON.parse(localStorage.getItem('store_recent_games_played'));
    const saved_recent_games_won = JSON.parse(localStorage.getItem('store_recent_games_won'));
    const saved_friends = JSON.parse(localStorage.getItem('friends'));
    const saved_my_unique_code = JSON.parse(localStorage.getItem('my_unique_code'));
    const saved_games_history = JSON.parse(localStorage.getItem('my_history'));
    const developer_tools = JSON.parse(localStorage.getItem('i_am_a_developer'));

    if (developer_tools) {
        i_am_a_developer = developer_tools;
    }

    if (savedName) {
        my_name = savedName;
    } else {
        // The user has not created a name yet
        my_name = "Guest Player"
    }

    if (savedHighscores) {
        my_highscores = savedHighscores;
    } else {
        // do nothing, because the array has already been created at the top
    }

    if (savedPoints) {
        my_points = savedPoints;
    } else {
        // do nothing, because the variable has already been created and set to zero at the top
    }

    if(saved_bibletar_svg) {
        my_bibletar_svg = saved_bibletar_svg;
    } else {
        // do nothing, has already been created to default
    }

    if (saved_cash) {
        my_cash = saved_cash;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_country) {
        my_country = saved_country;
        // console.log("my_country: " + (typeof my_country));
        // console.log("my_country: " + my_country);
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_games_played) {
        games_played = saved_games_played;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_recent_games_played) {
        store_recent_games_played = saved_recent_games_played;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_recent_games_won) {
        store_recent_games_won = saved_recent_games_won;
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_friends) {
        friends = saved_friends;
        // set scroll initially to a default of 0 | only do this in play.js
        if (friends.scroll_y !== undefined) { friends.scroll_y = 0; }
        // set friends online status to offline until proven other wise with data brokers | only do this in play.js
        if (friends.online !== undefined) { for (let i = 0; i < friends.online.length; i++) { friends.online[i] = "Offline"; }}
    } else {
        // do nothing, has already been created and set to default
    }

    if (saved_my_unique_code) {
        my_unique_code = saved_my_unique_code;
    } else {
        // do nothing, has already been created and set to default
    }

    /* this stuff should happen at the end, nothing should go below this inside this function 
    WARNING!!!! putting anything under this could reset people's data that they've worked
    months to get, CAUTION MUST BE EXERCISED, DON'T PUT ANY NEW FUNCTION OR DECLARATIONS BELOW THIS,
    it is DEPENDENT on other data already being received from localstorageandsessionstoragedata
    function, RUN LAST!! */
    if (saved_games_history) {
        my_history = saved_games_history;
        if (my_history.todays_date == undefined || my_history.todays_month == undefined || my_history.todays_year == undefined) {
            // these variables don't exist
            delete_my_history();
        }
        check_if_data_in_backup_history_needs_to_be_reset();
        use_backups_from_history_if_needed();
    } else {
        // do nothing, has already been created and set to default
    }

    data_has_been_retrieved_from_local_and_session_storage = true;
}

function check_if_data_in_backup_history_needs_to_be_reset() {
    /* Always run this function before saving scores or points, and preferably before updating
     data in backup history or awarding points or rewards */
    /* Data gets reset every day */
    const date = new Date();
    const date_num = date.getDate();
    const month_num = date.getMonth();
    const year_num = date.getFullYear();

// if any of them are different than, it's a different day, and the data needs to be reset
    if (my_history.todays_date !== date_num || my_history.todays_month !== month_num || my_history.todays_year !== year_num) {
        // reset games history
        reset_all_data_in_backup_history();
    } else {
        // do nothing, I don't need to reset my games history
    }

     /* HAPPENS AFTER: checking whether dates needs to be reset, because someone might be
     playing in the middle of the night, so we always need to check, and after all that
     we set todays date to the current data in our history */
    if (my_history.todays_date !== undefined) {
        my_history.todays_date = date_num;
    }
    if (my_history.todays_month !== undefined) {
        my_history.todays_month = month_num;
    }
    if (my_history.todays_year !== undefined) {
        my_history.todays_year = year_num;
    }
}
function reset_all_data_in_backup_history() {
    my_history.games_history = [];
    if (my_history.my_points !== undefined) {
        my_history.my_points = 0;
    }
    if (my_history.my_highscores !== undefined) {
        for (let i = 0; i < my_highscores.length; i++) {
            my_history.my_highscores[i] = 0;
        }
    }
    if (my_history.day_minutes_online_changed_log !== undefined) {
        my_history.day_minutes_online_changed_log = -30;
    }
    if (my_history.seconds_spent !== undefined) {
        my_history.seconds_spent = 0;
    }
    // resets your friends points to 0
    for (let i = 0; i < friends.points.length; i++) {
        friends.points[i] = 0;
    }
}

var corrupted_data = false;
function delete_my_history() {
    /* need to delete backup because it has become corrupted there are variables missing from the object,
    the reason why there might be variables missing from the object is because I added new variables that
    I also want to back up and track in my_history, or it could be because the user got hacked or
    someother unpredictable computer issue and etc. I also have to apply this in the function
    save_Data_to_Local_or_Session_Storage, or else it won't work, because remember, that the 
    corrupted data has already been loaded into the object and the only way to stop that
    from the start of the program is by refusing to save anything anymore, so the next time the
    program is loaded, no corrupt data is loaded into the object */
    localStorage.removeItem('my_history');
    corrupted_data = true;
}
function use_backups_from_history_if_needed () {
    /* It is possible that these values might not exist, always check if they exist before
    setting a different variable to it's value */
    if (my_points == 0) {
        /** If my_points equals 0 then we need to use our BACKUPS for points and highscores, remember that this is
         * the MOST EFFECTIVE WAY to know whether backups SPECIFICALLY for points and highscores are needed, which is
         * if your points equals 0
         */
        // cookies failed because site is blocking cookies, use data from back ups
        if (my_history.my_points !== undefined) {
            // if it exists
            my_points = my_history.my_points;
        } else {
            delete_my_history();
        }
        if (my_history.my_highscores !== undefined) {
            // if it exists
            for (let i = 0; i < my_highscores.length; i++) {
                my_highscores[i] = my_history.my_highscores[i];
            }
        } else {
            delete_my_history();
        }
    } else {
        // cookies worked
    }

    if (my_history.day_minutes_online_changed_log !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }
    if (my_history.seconds_spent !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }
    if (my_history.awards !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }
    if (my_history.amount_of_points_needed_to_recieve_an_award !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }
    if (my_history.cash_award !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }
    if (my_history.received_award !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }
    if (my_history.my_record_points !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }
    if (my_history.my_record_highscores !== undefined) {
        // nothing
    } else {
        delete_my_history();
    }

    /* save data, this happens after all the user's data has been loaded, and since cookies aren't
     working because they might be blocked by the website I need to save my_points and other 
     data needed in account after getting it from my backups stored in my_history */
    save_Data_to_Local_or_Session_Storage();

     /* An important thing I learned is that if I do if (my_history.my_points) does not actually
     mean the variable does not exist, but if the variable equals 0 it does not run, so the best
     way to check if the variable does not exist is by doing if (my_history.my_points !== undefined */
}

figure_out_whether_i_am_a_boy_or_a_girl();
function figure_out_whether_i_am_a_boy_or_a_girl () {
    if (my_bibletar_svg[0]  == 1) {
        i_am_a_boy = true;
        i_am_a_girl = false;
    } else {
        i_am_a_girl = true;
        i_am_a_boy = false;
    }
}

function displayMouseX_and_MouseY (x, y) {
    if (i_am_a_developer == true) {

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 1;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

        var background_box_x_size = 360;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        ctx.fillRect(x - 16, y - 29, background_box_x_size + 2, 42);
        ctx.fillStyle = 'rgba(253, 251, 251, 0.9)';
        ctx.fillRect(x - 15, y - 28, background_box_x_size, 40);
    
    
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 1;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        ctx.font = "25px Arial";
        ctx.fillStyle = 'rgb(190, 36, 36)';
        ctx.fillText("MouseX: " + mouseX + " MouseY: " + mouseY, x, y);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }

}

function titleText() {
    if(play_front_page_text.length < 20) {
        play_front_page_text.push(0);
    }

    // Bible.io Live Text
    if (play_front_page_text[0] == 0) {
        // When I keep erasing and rewriting it, I can't copy and paste the text, that's why I'm doing this
        big_text.innerText = 'Bible.io LIVE';
        play_front_page_text[0] +=1;
    } else {
        // do nothing
    }
    // console.log(big_text.innerText);
}

function loadingBox() {
    /**I plan to use this loading box on the page that shows when connecting players with other players
     * when the player or user is trying to get the game started
     */
    // looading box
    ctx.fillStyle = 'rgba(255, 26, 104, 1)';
    ctx.fillRect(50 + box_x_pos, canvas.height - 100, 50, 50);
    
    box_x_pos += 3;
    if (box_x_pos > canvas.width) {
        box_x_pos = -50;
    }

}

var scroll_bar_light_up = false;
var light_up_top_arrow = false;
var light_up_bottom_arrow = false;
function friendsBoard() {

    if (i_am_a_developer == true) {
        // running tests sometimes to see if my bibletar is being displayed correctly in mini version
        /** set first friend's bibletar to my bibletar, that way I don't have
         * to enter the game before I see if the sizing, x, and y coorindates for everything is correct
         */
        for (let i = 0; i < my_bibletar_svg.length; i++) {
            friends.bibletar[0][i] = my_bibletar_svg[i];
        }
    }
    
    var board_x_size = 260;
    // end board stroke
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillRect(board_x_size, 0, 1, canvas.height);

    // friends board is slightly transparent
    var gradient = ctx.createLinearGradient(0, 0, 260, 0);
    gradient.addColorStop(0, 'rgba(240, 238, 238, 0.5)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(220, 216, 216, 0.5)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 60, board_x_size, canvas.height);

    
    var friends_y_spacing = 130;
    var friends_info_x_alignment = 18;
    
    /* scroll bars using the variable friends_y_spacing so it must be below the variable declaration 
    also I am drawing the scroll bars before I draw the friends information because even though I doubt
    this will ever happen, if someone gets like 10,000 points in a day, their points will be draw on
    top of the scroll bar instead of being hidden by it */
    actual_scroll_bars_and_back_layer();
    
    for (let i = 0; i < friends.name.length; i++) {
        
        // friends' bibletar background border box display
        ctx.fillStyle = 'rgb(100, 102, 103)';
        ctx.fillRect(10, (i*friends_y_spacing) + 95 + friends.scroll_y, 100, 90);
        
        var online_y_baseline = -20;
        if (friends.online[friends_places_organized[i]] == "Online" || friends.online[friends_places_organized[i]] == "online") {
            ctx.fillStyle = 'rgb(78, 244, 97)'
        } else {
            ctx.fillStyle = 'rgb(244, 68, 68)'
        }
        ctx.fillRect(120 + friends_info_x_alignment, (i*friends_y_spacing) + 116 + friends.scroll_y + online_y_baseline, 100, 25);
        
        // black shadow add
        ctx.shadowColor = 'rgba(8, 8, 8, 1)';
        ctx.shadowBlur = 1;
        ctx.shadowOffsetX = 0.5;
        ctx.shadowOffsetY = 0.5;

        // online or offline text display
        ctx.font = "18px Arial";
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        var bolden_text = 2;
        for (let j = 0; j < bolden_text; j++) {
            ctx.fillText(friends.online[friends_places_organized[i]], 140 + friends_info_x_alignment, (i*friends_y_spacing) + 145 + friends.scroll_y + online_y_baseline - 10);
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


        // black shadow add
        ctx.shadowColor = 'rgb(255, 255, 255)';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0.5;
        ctx.shadowOffsetY = 0.5;

        // points text display
        ctx.font = "17px Arial";
        ctx.fillStyle = 'rgb(0, 0, 0)';
        var bolden_text = 6;
        for (let j = 0; j < bolden_text; j++) {
            ctx.fillText("Points: " + friends.points[friends_places_organized[i]], 120 + friends_info_x_alignment, (i * friends_y_spacing) + 163 + friends.scroll_y + online_y_baseline);
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


        // friends countries display
        function loadCountryData() {
            img_countries = new Image();
            var friends_country_svg = "./images/country_" + friends.countries[friends_places_organized[i]] + ".svg";
            img_countries.src = friends_country_svg;
           return img_countries;
        }
        if(img_countries_sources_friends[friends_places_organized[i]] == null) {
            img_countries_sources_friends[friends_places_organized[i]] = loadCountryData();
        }
        // black shadow add
        ctx.shadowColor = 'rgba(8, 8, 8, 0.6)';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        var bolden_text = 2;
        for (let j = 0; j < bolden_text; j++) {
            ctx.drawImage(img_countries_sources_friends[friends_places_organized[i]], 120 + friends_info_x_alignment, (i*friends_y_spacing) + 155 + friends.scroll_y, 60, 30);
        }
        

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        draw_players_bibletars(friends_places_organized[i], i);
        
        // behind friend's name box, slightly transparent
        var move_names_up = -2;
        ctx.fillStyle = "rgba(12, 12, 12, 0.5)"; 
        ctx.fillRect(7, 72 + (i * friends_y_spacing) + friends.scroll_y + move_names_up, 230, 22);

        
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 1;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;

    
        // name of friends
        ctx.font = "18px Arial";
        ctx.fillStyle = 'rgb(247, 245, 245)';
        ctx.fillText(friends.name[friends_places_organized[i]], 20, (i*friends_y_spacing) + 90 + friends.scroll_y + move_names_up);
    
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


    }
    
    // if the friends scroll up too high, it brings it back down
    for (let i = 0; i < 100; i++) {
        if (friends.scroll_y > 13) {
            friends.scroll_y += -1;
        } else {
            break;
        }
    }
    /* leniency cals, really hard to explain unless you do all tests yourself, I recommend you don't tweak 
    with this until you've spent like 5 hours testing everything, it's really complicated and I even got 
    confused with it myself and I had to spend a lot of time trying to reunderstand everything because it is 
    that confusing, this is what happens when you try to build your own custom scroll bar with JavaScript
    instead of using one with HTML, I can't use the custom HTML5 ones because I'm working with images and
    I don't know how to arrange, each part: the eyes, eyebrows, face, shirt, and etc in a specific way
    to form a bibletar in HTML5 that's why I had to try and recreate HTML5 scrollbars with JavaScript */
    var leniency_y_size = canvas.height - 100;
    const ninety_percent_of_friends_list_height = 600; 
    if ((friends.name.length * friends_y_spacing) < ninety_percent_of_friends_list_height) {
        leniency_y_size = canvas.height - 480;
    }
    // if friends scroll down is too low, it brings it back up
    for(let i = 0; i < 100; i++) {
        if (friends.scroll_y - leniency_y_size < (-1 * (friends.name.length * friends_y_spacing))) {
            friends.scroll_y += 1;
        } else {
            break;
        }
    }


    function actual_scroll_bars_and_back_layer () {
        // friends scroll bar back layer
        if (scroll_bar_light_up) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        } else {
            ctx.fillStyle = 'rgba(116, 116, 116, 0.5)';
        }
        ctx.fillRect(240, 0, 20, canvas.height);
    
        // friends scroll bar
        /* ensures that no matter how many friends you have, the friends scroll bar display never goes below or above the screen 
        I know it looks like it doesn't work, but it does, it's just because you don't have a lot of friends, that's why 
        */
        var scroll_bar_extra_height = 0;
        /* say canvas.height is sort of inaccurate because some of the space isn't being used, all we
         have to account for the minn_scroll_bar_height as well as the fact we are sort of using the 
         space incorrectly to, but that's okay */
        const unused_space = 155;
        const min_scroll_bar_height = 40;
        const scroll_bar_round_ends = [10, 10, 10, 10];
        const lower_movement_multiplier = ((canvas.height)/(friends.name.length * friends_y_spacing));
        const reduce_movement = friends.scroll_y * lower_movement_multiplier;
        // scroll bar height should be (viewport height/total content height) * track height
        // scroll_bar_extra_height = (canvas.height/friends.name.length);
        if (friends.name.length <= 0) {
            scroll_bar_extra_height = ((canvas.height - unused_space) * (((canvas.height - unused_space))/(0.1 * friends_y_spacing)));
        } else {
            scroll_bar_extra_height = ((canvas.height - unused_space) * ((canvas.height - unused_space)/(friends.name.length * friends_y_spacing)));
        }
        if (scroll_bar_light_up == true) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        } else {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        }
        ctx.beginPath();
        ctx.roundRect(240, (reduce_movement - 80) * -1, 20, min_scroll_bar_height + scroll_bar_extra_height, scroll_bar_round_ends);
        ctx.fill();
        if (scroll_bar_light_up == true) {
            ctx.fillStyle = 'rgba(158, 158, 158, 0.7)';
        } else {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        }
        ctx.beginPath();
        ctx.roundRect(243, (reduce_movement - 83) * -1, 14, (min_scroll_bar_height - 6) + scroll_bar_extra_height, scroll_bar_round_ends);
        ctx.fill();
    }


    // scroll bar arrows
    function draw_scroll_bars_arrows () {
        const arrows_x_pos = 130;
        const arrow1_y_pos = 100;
        const arrow2_y_pos = 650;
        const arrow_width = 40;
        const arrow_height = 30;
        
        // black shadow add
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;

        var bolden_text = 5;
        for (let i = 0; i < bolden_text; i++) {
            const toggled_scroll_bar_color = 'rgba(255, 255, 0, 0.9)';
            const not_toggled_scroll_bar_color = 'rgba(255, 255, 255, 0.9)';
            // arrows back rectangle
            if (light_up_top_arrow == true) {
                ctx.fillStyle = toggled_scroll_bar_color;
            } else {
                ctx.fillStyle = not_toggled_scroll_bar_color;
            }
            ctx.fillRect(arrows_x_pos - arrow_width * 1.5, arrow1_y_pos - (arrow_height/4), arrow_width * 3, arrow_height * 1.5);
            if (light_up_bottom_arrow == true) {
                ctx.fillStyle = toggled_scroll_bar_color;
            } else {
                ctx.fillStyle = not_toggled_scroll_bar_color;
            }
            ctx.fillRect(arrows_x_pos - arrow_width * 1.5, arrow2_y_pos - (arrow_height/4)*5, arrow_width * 3, arrow_height * 1.5);

        }
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        ctx.font = "18px Arial";
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.roundRect(20, 682, 225, 25, 30);
        ctx.fill();
        ctx.fillStyle = 'rgb(255, 0, 0)';
        if (friends.name.length > 0) {
            ctx.fillText("Scroll to see more friends", 30, 700);
        } else {
            ctx.fillText("No friends added here yet", 30, 700);
        }
        
        

        // arrow 1
        ctx.beginPath();
        ctx.moveTo(arrows_x_pos, arrow1_y_pos);   // Top point (x1, y1)
        ctx.lineTo(arrows_x_pos - (arrow_width/2), arrow1_y_pos + arrow_height);   // Bottom-left point (x2, y2)
        ctx.lineTo(arrows_x_pos + (arrow_width/2), arrow1_y_pos + arrow_height);  // Bottom-right point (x3, y3)
        ctx.closePath();       // Connects back to the top point
    
        // Fill with color
        ctx.fillStyle = "#3498db";
        ctx.fill();
    
        // arrow 2
        ctx.beginPath();
        ctx.moveTo(arrows_x_pos, arrow2_y_pos);   // Top point (x1, y1)
        ctx.lineTo(arrows_x_pos - (arrow_width/2), arrow2_y_pos - arrow_height);   // Bottom-left point (x2, y2)
        ctx.lineTo(arrows_x_pos + (arrow_width/2), arrow2_y_pos - arrow_height);  // Bottom-right point (x3, y3)
        ctx.closePath();       // Connects back to the top point
    
        // Fill with color
        ctx.fillStyle = "#3498db";
        ctx.fill();
    }

    if (mouseX < 256) {
        draw_scroll_bars_arrows();
        scroll_bar_light_up = true;
        light_up_bottom_arrow = false;
        light_up_top_arrow = false;
        if (mouseY < 133) {
            // go up
            friends.scroll_y += 6;
            light_up_top_arrow = true;
        } else {
            if (mouseY > 607) {
                // go down
                friends.scroll_y -= 6;
                light_up_bottom_arrow = true;
            }
        }
    } else {
        scroll_bar_light_up = false;
    }
    

    /**Shows my friends, should be at the bottom
     * this helps to block display for friends holder when the scroll happens
    */
    var height_of_friends_bar_rect = 70;
    var width_of_friends_bar_rect = 260;
    var gradient = ctx.createLinearGradient(0, 0, 0, height_of_friends_bar_rect);
    gradient.addColorStop(0, 'rgb(120, 201, 241)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(111, 239, 239)');
    gradient.addColorStop(1, 'rgb(0, 211, 222)');
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(120, 201, 241)';
    ctx.fillRect(0, 0, width_of_friends_bar_rect, height_of_friends_bar_rect);


    // transparent black overlay
    ctx.fillStyle = 'rgba(1, 0, 0, 0.1)';
    ctx.fillRect(0, 0, width_of_friends_bar_rect, height_of_friends_bar_rect)

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    var x_friends = 68;
    var y_friends = 50;

    
    ctx.font = "50px Arial";
    var bolden_text = 6;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillText("Friends", x_friends, y_friends);
    }
    ctx.strokeStyle = 'rgb(252, 249, 249)';
    ctx.strokeText("Friends", x_friends, y_friends);
    ctx.fillStyle = 'rgb(254, 251, 251)';
    ctx.fillText("Friends", x_friends, y_friends);

    // ctx.drawImage()
    
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    


    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var bolden_text = 1;
    for (let i = 0; i < bolden_text; i++) {
        ctx.drawImage(img_friends_star, 7, 7, 50, 50);
    }

    ctx.drawImage(img_friends_star, 7, 7, 50, 50);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

}

function myBibletar () {

    // WRITE Player's NAME

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    
    ctx.font = "30px Arial";
    ctx.strokeStyle = 'rgb(253, 250, 250)';
    ctx.strokeText(my_name, 1190, 680);
    ctx.fillStyle = 'rgb(250, 249, 249)';
    ctx.fillText(my_name, 1190, 680);
    
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    

    /** Have to recalculate the src link based off of my_bibletar_svg */
    img_background.src = "./images/background" + my_bibletar_svg[1] + ".svg";
    img_eyes.src = "./images/eyes" + my_bibletar_svg[6] + ".svg";
    img_noses.src = "./images/noses" + my_bibletar_svg[8] + ".svg";
    img_freckles.src = "./images/freckles" + my_bibletar_svg[11] + ".svg";
    if (i_am_a_boy == true) {
        /**You might be wondering why include face as well, because women's necks are in
         * fact visibily thinner, and men's necks are in fact visibly thicker, also
         * women sometimes put on makeup, which means their mouths = lips will be
         * different colors, also there are also some other differences which i will leave
         * up to the professionals
         */
        img_face.src = "./images/face_men" + my_bibletar_svg[2] + ".svg";
        img_shirt.src = "./images/shirt_men" + my_bibletar_svg[3] + ".svg";
        img_glasses.src = "./images/glasses_men" + my_bibletar_svg[4] + ".svg";
        img_hats.src = "./images/hats_men" + my_bibletar_svg[5] + ".svg";
        img_eyebrows.src = "./images/eyebrows_men" + my_bibletar_svg[7] + ".svg";
        img_mouths.src = "./images/mouths_men" + my_bibletar_svg[9] + ".svg";
        img_hair.src = "./images/hair_men" + my_bibletar_svg[10] + ".svg";
    } else {
        if (i_am_a_girl == true) {
            img_face.src = "./images/face_women" + my_bibletar_svg[2] + ".svg";
            img_shirt.src = "./images/shirt_women" + my_bibletar_svg[3] + ".svg";
            img_glasses.src = "./images/glasses_women" + my_bibletar_svg[4] + ".svg";
            img_hats.src = "./images/hats_women" + my_bibletar_svg[5] + ".svg";
            img_eyebrows.src = "./images/eyebrows_women" + my_bibletar_svg[7] + ".svg";
            img_mouths.src = "./images/mouths_women" + my_bibletar_svg[9] + ".svg";
            img_hair.src = "./images/hair_women" + my_bibletar_svg[10] + ".svg";
        }
    }
    /* not needed here, only needed in the one that draw all players bibletars for friends or for the game,
    but I'll probably forget so I will just leave it here */
    img_prevent_bug.src = "./images/hair_men" + 1 + ".svg";



    function resizeImageByPixels_and_draw (what_to_draw, x_pos_ribp, y_pos_ribp, pixel_size, type_of_drawing) {
        /** be careful there is a different between "=" and "+=" using the other the wrong can be CATASTROPHIC
         * for players, with the current code design, increase_width_by is the only thing that should
         * use "=" and not "-=" or "+=" !!!
         */
        my_pixels_height = pixel_size;
        var increase_width_by = 0;
        /* specific drawing is based to get the number that goes between the type of drawing whether
        background, hats, shirt, and etc and between the ".svg" so for instance hats_men3.svg or
        background25.svg, I am getting the number based between the type of drawing and the ".svg" this
        helps me access the actual drawing, not just based off of visible placement in the closet 
        or in the shop, but the actual number of the svg which never changes  
        */

        /** It is important to note that the way specific_drawing in accounts.js and shop.js is
         * exactly the same, it gets the correct svg number, but the detection method is different
         * in shop.js it calls the function detect_specific_drawing(specific_drawing, type_of_drawing);
         *  and goes through some complex math structure using different variables and searching through
         * an array of arrays, but here, it's all made simple, with the creation of my_bibletar_svg which
         * is based off of a complex math engine I designed in shop.js, I am easily able to detect the
         * svg number and get the specific drawing.
         * 
         */
        var specific_drawing = my_bibletar_svg[type_of_drawing];
        if (type_of_drawing == 3) {
            // console.log(specific_drawing);
        }

        // over here I resize the width based off of the given height
        // background
        if (type_of_drawing == 1) {
            increase_width_by = 1.2;
        }
        //face
        if (type_of_drawing == 2) {
            increase_width_by = 1.1;
        }
        // shirt
        if (type_of_drawing == 3) {
            // default
            increase_width_by = 1.7;

            if (i_am_a_boy == true) {
                if (specific_drawing >= 18 && specific_drawing <= 20) {
                    my_pixels_height += 15;
                    x_pos_ribp -= 1;
                    y_pos_ribp -= 7;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 21 || specific_drawing >= 23 && specific_drawing <= 26) {
                    my_pixels_height += 0;
                    x_pos_ribp -= 3;
                    y_pos_ribp += 0;
                    increase_width_by = 1.8;
                }
                 if (specific_drawing == 22) {
                    my_pixels_height += 10;
                    x_pos_ribp -= 4;
                    y_pos_ribp += 0;
                    increase_width_by = 1.65;
                }
                if (specific_drawing >= 27 && specific_drawing <= 29) {
                    my_pixels_height += 0;
                    x_pos_ribp -= 5;
                    y_pos_ribp += 0;
                    increase_width_by = 1.8;
                }
                if (specific_drawing >= 38 && specific_drawing <= 62 || specific_drawing == 30) {
                     my_pixels_height += 15;
                     x_pos_ribp += -6;
                     y_pos_ribp -= 10;
                     increase_width_by = 1.60;
                }
                if (specific_drawing >= 58 && specific_drawing <= 62) {
                     my_pixels_height -= 10;
                     x_pos_ribp += 2;
                     y_pos_ribp += 6;
                     increase_width_by = 1.7;
                }
                if (specific_drawing >= 69 && specific_drawing <= 74) {
                    my_pixels_height += 15;
                    x_pos_ribp += -11;
                    y_pos_ribp -= 10;
                    increase_width_by = 1.65;
                }
                if (specific_drawing == 82) {
                    my_pixels_height += 5;
                    x_pos_ribp -= 6;
                    y_pos_ribp -= 7;
                    increase_width_by = 1.76;
                }
                if (specific_drawing == 85) {
                    my_pixels_height += 50;
                    x_pos_ribp -= 2;
                    y_pos_ribp -= 52;
                    increase_width_by = 1.16;
                }
            } else {
                if (i_am_a_girl == true ) {
                    if (specific_drawing == 2) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 8.5;
                        y_pos_ribp -= 5;
                        increase_width_by = 1.75;
                    }
                    if (specific_drawing == 27) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 8.5;
                        y_pos_ribp -= 5;
                        increase_width_by = 1.75;
                    }
                    if (specific_drawing == 28) {
                        my_pixels_height += 5;
                        x_pos_ribp += -2;
                        y_pos_ribp -= 4;
                        increase_width_by = 1.7;
                    }
                }
            }
        }
        // glasses
        if (type_of_drawing == 4) {
            // default
            my_pixels_height -= 11.9;
            x_pos_ribp -= 62;
            y_pos_ribp -= 37;
            increase_width_by = 4.0;
            if (i_am_a_boy == true ) {
                if (specific_drawing == 45 || specific_drawing == 46) {
                    my_pixels_height += 34;
                    increase_width_by = 2.1;
                    y_pos_ribp -= 4;
                }
                if (specific_drawing == 60 || specific_drawing == 61) {
                    my_pixels_height += 140;
                    x_pos_ribp -= 18;
                    y_pos_ribp -= 53;
                    increase_width_by = 0.9;
                }
            } else {
                if (i_am_a_girl == true) {
                    if (specific_drawing == 22) {
                        my_pixels_height += 140;
                        x_pos_ribp -= 18;
                        y_pos_ribp -= 53;
                        increase_width_by = 0.9;
                }
                }
            }
        }
        // hats
       if (type_of_drawing == 5) {
            increase_width_by += 2.0;
            if (i_am_a_boy == true) {
                if (specific_drawing >= 1 && specific_drawing <= 8) {
                    // caps
                    my_pixels_height += 11;
                    x_pos_ribp -= 93;
                    y_pos_ribp -= 10;
                    increase_width_by = 3.0;
                }
                if (specific_drawing >= 9 && specific_drawing <= 17) {
                    my_pixels_height += 21;
                    x_pos_ribp -= 96.5;
                    y_pos_ribp -= 40;
                    increase_width_by = 3.0;
                }
                if (specific_drawing >= 18 && specific_drawing <= 22) {
                    my_pixels_height += 21;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 40;
                    increase_width_by = 3.0;
                }
                if (specific_drawing == 23) {
                    my_pixels_height += 121;
                    x_pos_ribp -= 100.5;
                    y_pos_ribp -= 140;
                    increase_width_by = 1.3;
                }
                if (specific_drawing == 24) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 67;
                    increase_width_by = 1.3;
                }
                if (specific_drawing >= 25 && specific_drawing <= 27 || specific_drawing == 31) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 95.5;
                    y_pos_ribp -= 77;
                    increase_width_by = 1.95;
                }
                if (specific_drawing == 28) {
                    my_pixels_height += 90;
                    x_pos_ribp -= 98.5;
                    y_pos_ribp -= 107;
                    increase_width_by = 1.55;
                }
                if (specific_drawing == 29) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 88.5;
                    y_pos_ribp -= 78;
                    increase_width_by = 1.75;
                }
                if (specific_drawing == 30 || specific_drawing >= 32 && specific_drawing <= 39) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 99.5;
                    y_pos_ribp -= 37;
                    increase_width_by = 3.15;
                }
                if (specific_drawing >= 40 && specific_drawing <= 42) {
                    my_pixels_height += 180;
                    x_pos_ribp -= 109.5;
                    y_pos_ribp -= 52;
                    increase_width_by = 1.25;
                }
                if (specific_drawing == 44) {
                    my_pixels_height += 160;
                    x_pos_ribp -= 70.5;
                    y_pos_ribp -= 45;
                    increase_width_by = 0.80;
                }
                if (specific_drawing == 43 || specific_drawing >= 45 && specific_drawing <= 48) {
                    my_pixels_height += 150;
                    x_pos_ribp -= 95.5;
                    y_pos_ribp -= 20;
                    increase_width_by = 1.1;
                }
                if (specific_drawing >= 49 && specific_drawing <= 53) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 67.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 2.3;
                }
                if (specific_drawing >= 54 && specific_drawing <= 57) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 67.5;
                    y_pos_ribp -= 75;
                    increase_width_by = 1.4;
                }
                if (specific_drawing >= 58 && specific_drawing <= 65) {
                    my_pixels_height += 25;
                    x_pos_ribp -= 77.5;
                    y_pos_ribp -= 30;
                    increase_width_by = 2.4;
                }
                if (specific_drawing >= 66 && specific_drawing <= 67) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 84.5;
                    y_pos_ribp -= 72;
                    increase_width_by = 1.7;
                }
                if (specific_drawing >= 68 && specific_drawing <= 71) {
                    my_pixels_height += -20;
                    x_pos_ribp -= 56.5;
                    y_pos_ribp -= -12;
                    increase_width_by = 4.7;
                }
                if (specific_drawing >= 72 && specific_drawing <= 73) {
                    my_pixels_height += 50;
                    x_pos_ribp -= 62.5;
                    y_pos_ribp -= 59;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 74) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 97.5;
                    y_pos_ribp -= 67;
                    increase_width_by = 1.9;
                }
                if (specific_drawing == 75) {
                    my_pixels_height += 130;
                    x_pos_ribp -= 102.5;
                    y_pos_ribp -= 60;
                    increase_width_by = 1.2;
                }
                if (specific_drawing >= 76 && specific_drawing <= 77) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 108.5;
                    y_pos_ribp -= 30;
                    increase_width_by = 3.5;
                }
                if (specific_drawing == 78) {
                    my_pixels_height += 130;
                    x_pos_ribp -= 69.5;
                    y_pos_ribp -= 22;
                    increase_width_by = 0.9;
                }
                if (specific_drawing == 79) {
                    my_pixels_height += 30;
                    x_pos_ribp -= 43.5;
                    y_pos_ribp -= 53;
                    increase_width_by = 1.4;
                }
                if (specific_drawing >= 80 && specific_drawing <= 82) {
                    my_pixels_height += 40;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 45;
                    increase_width_by = 1.6;
                }
                if (specific_drawing >= 83 && specific_drawing <= 95) {
                        my_pixels_height += 38;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 42;
                        increase_width_by = 1.7;
                }
                if (specific_drawing >= 96 && specific_drawing <= 104) {
                        my_pixels_height += 8;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 12;
                        increase_width_by = 2.5;
                }
                if (specific_drawing >= 105 && specific_drawing <= 109) {
                        my_pixels_height += 98;
                        x_pos_ribp -= 53.0;
                        y_pos_ribp -= 112;
                        increase_width_by = 0.9;
                }
                if (specific_drawing >= 110 && specific_drawing <= 111) {
                        my_pixels_height += 48;
                        x_pos_ribp -= 96.0;
                        y_pos_ribp -= 30;
                        increase_width_by = 2.4;
                }
                if (specific_drawing == 112) {
                        my_pixels_height += 38;
                        x_pos_ribp -= 60.0;
                        y_pos_ribp -= 40;
                        increase_width_by = 1.6;
                }
                if (specific_drawing == 113) {
                        my_pixels_height += 48;
                        x_pos_ribp -= 66.0;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.6;
                }
                if (specific_drawing >= 114 && specific_drawing <= 120) {
                        my_pixels_height += 28;
                        x_pos_ribp -= 91.0;
                        y_pos_ribp -= 34;
                        increase_width_by = 2.7;
                }
                if (specific_drawing >= 121 && specific_drawing <= 127) {
                        my_pixels_height += 168;
                        x_pos_ribp -= 94.5;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 128 && specific_drawing <= 129) {
                        my_pixels_height += 248;
                        x_pos_ribp -= 85.5;
                        y_pos_ribp -= 105;
                        increase_width_by = 0.7;
                }
                if (specific_drawing == 130) {
                        my_pixels_height += 178;
                        x_pos_ribp -= 84.5;
                        y_pos_ribp -= 25;
                        increase_width_by = 0.85;
                }
                if (specific_drawing == 132) {
                        my_pixels_height += 68;
                        x_pos_ribp -= 65.5;
                        y_pos_ribp -= 75;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 133 && specific_drawing <= 136) {
                        my_pixels_height += 98;
                        x_pos_ribp -= 97.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.5;
                }
                if (specific_drawing >= 137 && specific_drawing <= 140) {
                        my_pixels_height += 123;
                        x_pos_ribp -= 98.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 141 && specific_drawing <= 144) {
                        my_pixels_height += 15;
                        x_pos_ribp -= 43.5;
                        y_pos_ribp += 145;
                        increase_width_by = 1.8;
                }
                if (specific_drawing >= 145 && specific_drawing <= 148) {
                        my_pixels_height -= 13;
                        x_pos_ribp -= 78.5;
                        y_pos_ribp += 80;
                        increase_width_by = 5.0;
                }
                if (specific_drawing >= 149 && specific_drawing <= 152) {
                        my_pixels_height += 133;
                        x_pos_ribp -= 76.5;
                        y_pos_ribp += 76;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 153 && specific_drawing <= 161) {
                        my_pixels_height += 90;
                        x_pos_ribp -= 96.5;
                        y_pos_ribp -= 10;
                        increase_width_by = 1.6;
                }
                if (specific_drawing >= 163 && specific_drawing <= 166) {
                        my_pixels_height += 160;
                        x_pos_ribp -= 90.5;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 167 && specific_drawing <= 169) {
                        my_pixels_height += 160;
                        x_pos_ribp -= 122.5;
                        y_pos_ribp -= 23;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 170 && specific_drawing <= 172) {
                        my_pixels_height += 230;
                        x_pos_ribp -= 111.5;
                        y_pos_ribp -= 20;
                        increase_width_by = 0.9;
                }
                if (specific_drawing == 173) {
                        my_pixels_height += 225;
                        x_pos_ribp -= 94.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 0.8;
                }
                if (specific_drawing == 174) {
                        my_pixels_height += 40;
                        x_pos_ribp -= 78.5;
                        y_pos_ribp -= 48;
                        increase_width_by = 2.0;
                }
                if (specific_drawing == 175) {
                        my_pixels_height += 30;
                        x_pos_ribp -= 69.5;
                        y_pos_ribp -= 38;
                        increase_width_by = 2.0;
                }
                if (specific_drawing == 176 || specific_drawing == 177) {
                        my_pixels_height += 90;
                        x_pos_ribp -= 74.5;
                        y_pos_ribp -= 98;
                        increase_width_by = 1.25;
                }
                if (specific_drawing == 178) {
                        my_pixels_height += 225;
                        x_pos_ribp -= 72.5;
                        y_pos_ribp -= 118;
                        increase_width_by = 0.65;
                }
                if (specific_drawing >= 179 && specific_drawing <= 180) {
                        my_pixels_height += 35;
                        x_pos_ribp -= 66.5;
                        y_pos_ribp -= 37;
                        increase_width_by = 1.9;
                }
                if (specific_drawing >= 183 && specific_drawing <= 187) {
                        my_pixels_height += 15;
                        x_pos_ribp -= 24.5;
                        y_pos_ribp -= 37;
                        increase_width_by = 1.2;
                }
                if (specific_drawing >= 190 && specific_drawing <= 193) {
                        my_pixels_height += 75;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 78;
                        increase_width_by = 1.2;
                }
                if (specific_drawing >= 195 && specific_drawing <= 197) {
                        my_pixels_height += 275;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 88;
                        increase_width_by = 0.8;
                }
            } else {
                if (i_am_a_girl == true) {
                    /** replace bibletar_hats with specific_drawing, I upgraded detection skills, this
                     * variable is more accurate and yes, it knows whether it is for hats, glasses or 
                     * shirt, and etc
                     */
                    // default 
                    increase_width_by = 1.4;
                    if (specific_drawing > 1 && specific_drawing <= 3) {
                        my_pixels_height += 0;
                        x_pos_ribp += 0;
                        y_pos_ribp += 0;
                        increase_width_by = 1.4;
                    }
                    if (specific_drawing == 4) {
                        my_pixels_height += 76;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 83;
                        increase_width_by = 1.2;
                    }
                    if (specific_drawing >= 5 && specific_drawing <= 7) {
                        my_pixels_height += 11;
                        x_pos_ribp -= 93;
                        y_pos_ribp -= 10;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 8 && specific_drawing <= 9) {
                        my_pixels_height += 25;
                        x_pos_ribp -= 62;
                        y_pos_ribp -= 35;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing == 10) {
                        my_pixels_height += 55;
                        x_pos_ribp -= 57;
                        y_pos_ribp -= 62;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing >= 11 && specific_drawing <= 13) {
                        my_pixels_height += 155;
                        x_pos_ribp -= 117;
                        y_pos_ribp -= 32;
                        increase_width_by = 1.4;
                    }
                    if (specific_drawing == 14) {
                        my_pixels_height += 20;
                        x_pos_ribp -= 95;
                        y_pos_ribp -= 32;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 15 && specific_drawing <= 16) {
                        my_pixels_height += 10;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 22;
                        increase_width_by = 2.7;
                    }
                    if (specific_drawing == 17) {
                        my_pixels_height += 50;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 62;
                        increase_width_by = 1.6;
                    }
                    if (specific_drawing == 18) {
                        my_pixels_height += 100;
                        x_pos_ribp -= 63;
                        y_pos_ribp -= 112;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 19 && specific_drawing <= 20) {
                        my_pixels_height += 120;
                        x_pos_ribp -= 78;
                        y_pos_ribp -= 40;
                        increase_width_by = 1.1;
                    }
                    if (specific_drawing >= 21 && specific_drawing <= 22) {
                        my_pixels_height += 120;
                        x_pos_ribp -= 98;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing == 23) {
                        my_pixels_height += 140;
                        x_pos_ribp -= 111;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing == 24) {
                        my_pixels_height += 230;
                        x_pos_ribp -= 111;
                        y_pos_ribp -= 20;
                        increase_width_by = 0.9;
                    }
                    if (specific_drawing >= 25 && specific_drawing <= 34) {
                        my_pixels_height += 45;
                        x_pos_ribp -= 67;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.7;
                    }
                    if (specific_drawing == 35) {
                        my_pixels_height += 25;
                        x_pos_ribp -= 73;
                        y_pos_ribp -= 35;
                        increase_width_by = 2.3;
                    }
                    if (specific_drawing == 36) {
                        my_pixels_height += 275;
                        x_pos_ribp -= 63.5;
                        y_pos_ribp -= 90;
                        increase_width_by = 0.8;
                    }
                    if (specific_drawing == 37) {
                        my_pixels_height += 20;
                        x_pos_ribp -= 63;
                        y_pos_ribp -= 30;
                        increase_width_by = 2.25;
                    }
                    if (specific_drawing == 38) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 5;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 39 && specific_drawing <= 41) {
                        my_pixels_height += 40;
                        x_pos_ribp -= 200;
                        y_pos_ribp -= 40;
                        increase_width_by = 5.0;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 44) {
                        my_pixels_height += 80;
                        x_pos_ribp -= 175;
                        y_pos_ribp -= 85;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing == 45) {
                        my_pixels_height += 100;
                        x_pos_ribp -= 35;
                        y_pos_ribp -= 65;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 46 && specific_drawing <= 48) {
                        my_pixels_height += 150;
                        x_pos_ribp -= 135;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.5;
                    }
                    if (specific_drawing >= 49 && specific_drawing <= 51) {
                        my_pixels_height += 45;
                        x_pos_ribp -= 125;
                        y_pos_ribp -= 50;
                        increase_width_by = 2.9;
                    }
                }
            }
        }
        // eyes
        if (type_of_drawing == 6) {
            increase_width_by = 4.8;
            x_pos_ribp += 2;
        }
        // eyebrows
        if (type_of_drawing == 7) {
            increase_width_by = 8.3;
        }
        // noses
        if (type_of_drawing == 8) {
            /**sometimes need to add a default so that other coders are developers don't think the nose
             * has disappeared or some of my other code isn't working
             */
            // default
            increase_width_by = 0.5;
            if (specific_drawing == 1 || specific_drawing == 2) {
                increase_width_by = 0.5;
            }
            if (specific_drawing == 3) {
                my_pixels_height += 3;
                increase_width_by = 0.4;
            }
            if (specific_drawing == 4) {
                my_pixels_height -= 18;
                x_pos_ribp += 0;
                y_pos_ribp += 10;
                increase_width_by = 2.0;
            }
            if (specific_drawing == 6) {
                my_pixels_height -= 4;
                x_pos_ribp -= 5;
                y_pos_ribp += 3;
                increase_width_by = 1.0;
            }
            if (specific_drawing == 8) {
                my_pixels_height += 0;
                x_pos_ribp -= 3;
                y_pos_ribp += 0;
                increase_width_by = 1.0;
            }
            if (specific_drawing == 9) {
                my_pixels_height -= 15;
                x_pos_ribp += 3;
                y_pos_ribp += 13;
                increase_width_by = 0.7;
            }
            if (specific_drawing == 10) {
                my_pixels_height += 0;
                x_pos_ribp += 2;
                y_pos_ribp += 0;
                increase_width_by = 0.44;
            }
            if (specific_drawing == 11 || specific_drawing == 12) {
                my_pixels_height -= 15;
                x_pos_ribp -= 0;
                y_pos_ribp += 13;
                increase_width_by = 1.7;
            }
        }
        // mouths
        if (type_of_drawing == 9) {
            increase_width_by = 3.3;
        }
        // hair
        if (type_of_drawing == 10) {
            /* because depending on the type of hair especially girls hairs, resizing shapes will have to 
            differ by a lot, it will be based off of 2 things, whether the player is male or female as well
            as off of the variable bibletar_hair, it's not just resizing the width that needs to take
            place but in some scenarios even the height as well,
            as of the UPGRADE that took place on August 31, 2026, I will no longer be using the variable bibletar_hair, 
            I will be using the variable specific_drawing */
            if (i_am_a_boy == true) {
                increase_width_by = 3.0;
                if (specific_drawing >= 10 && specific_drawing <= 14) {
                    my_pixels_height += 6;
                    x_pos_ribp -= 20;
                    y_pos_ribp += 7;
                    increase_width_by = 3.1;
                }
                if (specific_drawing >= 15 && specific_drawing <= 20) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 13;
                    y_pos_ribp -= 12;
                    increase_width_by = 1.5;
                }
                if (specific_drawing >= 21 && specific_drawing <= 28) {
                    my_pixels_height += 10;
                    x_pos_ribp -= 4.5;
                    y_pos_ribp -= 0;
                    increase_width_by = 2.6;
                }
                if (specific_drawing >= 36 && specific_drawing <= 42) {
                    my_pixels_height += 27;
                    x_pos_ribp -= 4.5;
                    y_pos_ribp -= 20;
                    increase_width_by = 2.0;
                }
                if (specific_drawing >= 43 && specific_drawing <= 49) {
                    my_pixels_height += 13;
                    x_pos_ribp -= 13.5;
                    y_pos_ribp -= -8;
                    increase_width_by = 2.8;
                }
                if (specific_drawing >= 50 && specific_drawing <= 56) {
                    my_pixels_height += 35;
                    x_pos_ribp -= 48.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.5;
                }
                if (specific_drawing == 57) {
                    my_pixels_height += 63;
                    x_pos_ribp -= 15.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 1.53;
                }
                if (specific_drawing >= 58 && specific_drawing <= 63) {
                    my_pixels_height += 63;
                    x_pos_ribp -= 11.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 64) {
                    my_pixels_height += 33;
                    x_pos_ribp -= 25.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.2;
                }
                if (specific_drawing >= 65 && specific_drawing <= 70) {
                    my_pixels_height += 43;
                    x_pos_ribp -= 25.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.0;
                }
                if (specific_drawing == 71 || specific_drawing == 72 || specific_drawing == 74 || specific_drawing == 76) {
                    my_pixels_height += -20;
                    x_pos_ribp -= -13;
                    y_pos_ribp -= -115;
                    increase_width_by = 4.9;
                }
                if (specific_drawing == 73 || specific_drawing == 75 || specific_drawing == 77) {
                    my_pixels_height += 90;
                    x_pos_ribp -= 8;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.1;
                }
                if (specific_drawing == 78 || specific_drawing == 80 || specific_drawing == 82 || specific_drawing == 84 || specific_drawing == 86) {
                    my_pixels_height += -3;
                    x_pos_ribp -= -3;
                    y_pos_ribp -= -100;
                    increase_width_by = 3.1;
                }
                if (specific_drawing == 79 || specific_drawing == 81 || specific_drawing == 83 || specific_drawing == 85 || specific_drawing == 87) {
                    my_pixels_height += 100;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.0;
                }
                if (specific_drawing >= 88 && specific_drawing <= 92) {
                    my_pixels_height += 100;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.0;
                }
                if (specific_drawing >= 93 && specific_drawing <= 98) {
                    my_pixels_height += 133;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 3;
                    increase_width_by = 0.8;
                }
                if (specific_drawing >= 99 && specific_drawing <= 104) {
                    my_pixels_height += 233;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 10;
                    increase_width_by = 0.5;
                }
            } else {
                if (i_am_a_girl == true) {
                    if (specific_drawing >  0 && specific_drawing < 6) {
                        /* my_pixels_height to increase size and increase_width_by is for resizing
                         the width of the image base off of the height *BE CAREFUL!!!!! */
                        my_pixels_height += 81;
                        x_pos_ribp -= 33;
                        y_pos_ribp -= 25;
                        increase_width_by = 1.6;
                    }
                    if (specific_drawing >= 6 && specific_drawing <= 11) {
                        my_pixels_height += 121;
                        x_pos_ribp -= 14;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 12 && specific_drawing <= 17) {
                        my_pixels_height += 175;
                        x_pos_ribp -= 17;
                        y_pos_ribp -= 35;
                        increase_width_by = 0.8;
                    }
                    if (specific_drawing >= 18 && specific_drawing <= 23) {
                        my_pixels_height += 133;
                        x_pos_ribp -= 18;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.13;
                    }
                    if (specific_drawing >= 24 && specific_drawing <= 29) {
                        my_pixels_height += 183;
                        x_pos_ribp -= 21;
                        y_pos_ribp -= 0;
                        increase_width_by = 0.83;
                    }
                    if (specific_drawing >= 30 && specific_drawing <= 35) {
                        my_pixels_height += 234;
                        x_pos_ribp -= 25;
                        y_pos_ribp -= 10;
                        increase_width_by = 0.70;
                    }
                    if (specific_drawing >= 36 && specific_drawing <= 41) {
                        my_pixels_height += 204;
                        x_pos_ribp -= 23;
                        y_pos_ribp -= 24;
                        increase_width_by = 0.73;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 47) {
                        my_pixels_height += 154;
                        x_pos_ribp -= 50;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.2;
                    }
                    if (specific_drawing >= 48 && specific_drawing <= 53) {
                        my_pixels_height += 126;
                        x_pos_ribp -= 17;
                        y_pos_ribp -= 22;
                        increase_width_by = 1.00;
                    }
                    if (specific_drawing >= 54 && specific_drawing <= 60) {
                        my_pixels_height += 180;
                        x_pos_ribp -= 55;
                        y_pos_ribp -= 12;
                        increase_width_by = 1.10;
                    }
                }
            }
        }
        if (type_of_drawing == 11) {
            if (specific_drawing > 0) {
                increase_width_by = 4.0;
            }
        }
        /**careful not to confuse function parameters with variables, that's why I added
         * the _ribp
         */

        my_pixels_width = (my_pixels_height*increase_width_by);
        if (what_to_draw && what_to_draw.complete && what_to_draw.naturalWidth > 0) {
            ctx.drawImage(what_to_draw, x_pos_ribp, y_pos_ribp, my_pixels_width, my_pixels_height);
        }
        /**Don't run the printMeOutSvgFileNumber function for to long, or else it will crash your computer
         */
        // printMeOutSvgFileNumber();
    }
    /** drawing / x_pos / y_pos / size / type, reference lines 29-38 or if that changes reference 
     * function called item_chosen specifcally for closet_section NOT shop_section
     */

    var shift_bibletar_x_over = 170;
    var shift_bibletar_y_over = 250;

    touching_bibletar = (mouseX > 1149 && mouseX < 1506 && mouseY > 347 && mouseY < 647);

    if (touching_bibletar && home_page == 1) {
        ctx.save();
        ctx.filter = 'brightness(150%)';
        document.body.style.cursor = "pointer";
    }

    resizeImageByPixels_and_draw(img_background, 980 + shift_bibletar_x_over, 100 + shift_bibletar_y_over, 300, 1);
    resizeImageByPixels_and_draw(img_face, 1067.5 + shift_bibletar_x_over, 145 + shift_bibletar_y_over, 175, 2);
    resizeImageByPixels_and_draw(img_freckles, 1106 + shift_bibletar_x_over, 223 + shift_bibletar_y_over, 30, 11);
    resizeImageByPixels_and_draw(img_shirt, 1077 + shift_bibletar_x_over, 300 + shift_bibletar_y_over, 100, 3);
    resizeImageByPixels_and_draw(img_eyes, 1115 + shift_bibletar_x_over, 200 + shift_bibletar_y_over, 20, 6);
    resizeImageByPixels_and_draw(img_eyebrows, 1114 + shift_bibletar_x_over, 187 + shift_bibletar_y_over, 12, 7);
    resizeImageByPixels_and_draw(img_mouths, 1139 + shift_bibletar_x_over, 260 + shift_bibletar_y_over, 17, 9);
    resizeImageByPixels_and_draw(img_noses, 1153 + shift_bibletar_x_over, 220 + shift_bibletar_y_over, 30, 8);
    resizeImageByPixels_and_draw(img_glasses, 1150 + shift_bibletar_x_over, 230 + shift_bibletar_y_over, 50, 4);
    resizeImageByPixels_and_draw(img_hair, 1097 + shift_bibletar_x_over, 135 + shift_bibletar_y_over, 44, 10);
    resizeImageByPixels_and_draw(img_hats, 1150 + shift_bibletar_x_over, 140 + shift_bibletar_y_over, 50, 5);

    if (touching_bibletar) {
        ctx.restore();
    }

}

function onlineDisplay() {
    // for home page 1
    if (online < 1) {
        document.getElementById('live-stats-0').innerText = "OFFLINE";
    } else {
        document.getElementById('live-stats-0').innerText = ("Online: " + online);
    }
}

function myScoresDisplay () {
    // for home page 1
    document.getElementById('live-stats-1').innerText = ("Points: " + my_points);
    document.getElementById('live-stats-2').innerText = ("Highscore: " + my_highscores[level - 1]);
    
    const award_size = 180;
    /* get the css left and top number from div 'my-live-stats' and remove px from it and convert 
    the string to a number/integer, this way I never have to update them separately, I just have to update
    everything in once place, which is just in play.css */
    const element_box = document.getElementById('my-live-stats');
    const num1 = window.getComputedStyle(element_box).left;
    const num2 = window.getComputedStyle(element_box).top;
    const minor_x_pos_change = 6;
    const minor_y_pos_change = 100;
    const stats_x_pos_background = (Number(num1.split("px")[0]) + minor_x_pos_change);
    const stats_y_pos_background = (Number(num2.split("px")[0]) + minor_y_pos_change);
    // const stats_x_pos_background = 373.5;
    // const stats_y_pos_background = 565.5;

    
    ctx.fillStyle = 'rgba(255, 2, 2, 0.9)';
    ctx.fillRect(stats_x_pos_background, stats_y_pos_background, award_size, award_size * - 1);

    /* amount needed till award - box fills up with green when you get more points, 
    when it's full it means you've earned an award */
    var amount_in_percentage_needed_till_award = ( my_points /my_history.amount_of_points_needed_to_recieve_an_award);
    if (my_points >= my_history.amount_of_points_needed_to_recieve_an_award) {
        // already hit the 1000 points
        amount_in_percentage_needed_till_award = 1;
    }
    // console.log(amount_in_percentage_needed_till_award);
    ctx.fillStyle = 'rgba(74, 255, 2, 0.9)';
    ctx.fillRect(stats_x_pos_background, stats_y_pos_background, award_size, (award_size * amount_in_percentage_needed_till_award) * - 1);
    
    ctx.font = "20px Arial";
    
    // black shadow add
    ctx.shadowColor = "white";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    var x_shift = -80;
    const server_message_y_pos = 75;
    const server_message_x_pos = 490;

    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText("Bible.io Server Status: ", 280, server_message_y_pos);

    var bolden_text = 5;
    for (let i = 0; i < bolden_text; i++) {
        if (online < 1) {
            if (stop_watch_in_seconds < 60) {
                const date = new Date();
                const seconds = date.getSeconds();
                var dots_animate = ["", ".", "..", "..."];
                x_shift = -178;
                ctx.fillStyle = 'rgb(174, 4, 4)';
                ctx.fillText("Checking server connection" + dots_animate[(seconds % dots_animate.length)] + "  validating host session", server_message_x_pos, server_message_y_pos);
            } else {
                ctx.fillStyle = 'rgb(174, 4, 4)';
                ctx.fillText("Failure... Error!", server_message_x_pos, server_message_y_pos);
            }
        } else {
            x_shift = 27;
            // if online is greater than zero that means you are connected to the Bible.io server and are online
            ctx.fillStyle = 'rgb(15, 104, 5)';
            ctx.fillText("Online", server_message_x_pos, server_message_y_pos);
        }
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

function displayLevels() {
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    // background box for levels
    ctx.fillStyle = 'rgb(124, 116, 119)';
    ctx.fillRect(280, 575, 800, 60);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // levels display
    
    for (let i = 0; i < my_highscores.length; i++) {
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;


        ctx.font = "20px Arial";
        if ((i+1) == level) {
            ctx.fillStyle = 'rgb(22, 245, 14)';
        } else {
            ctx.fillStyle = 'rgb(254, 253, 253)';
        }
        const levels_x_pos = 300;
        const levels_y_pos = 585;
        const levels_width = 110;
        const levels_height = 40;
        const spacing_between_level_boxes = 150;
        if (mouseY > 574 && mouseY < 635) {
            if (mouseX > 275 && mouseX < 890) {
                if (mouseX > (levels_x_pos + (i * spacing_between_level_boxes)) && mouseX < (levels_x_pos + levels_width + (i*spacing_between_level_boxes))) {
                    // mouse is on level buttons then change color
                    if ((level - 1) == i) {
                        // if your mouse is hovering over a selected level button, the color will barely change
                        ctx.fillStyle = 'rgb(102, 255, 0)';
                    } else {
                        ctx.fillStyle = 'rgb(251, 255, 0)';
                    }
                    document.body.style.cursor = "pointer";
                }
            }
        }

        
        ctx.fillRect(levels_x_pos + (i * spacing_between_level_boxes), levels_y_pos, levels_width, levels_height);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // Levels text display
        ctx.font = "20px Arial";
        ctx.fillStyle = 'rgb(6, 6, 6)';
        ctx.fillText("Level " + (i + 1), levels_x_pos + 20 + (i * spacing_between_level_boxes), levels_y_pos + 25);
    }

    // level type display
    function display_mode_type(x, y) {
        var mode_difficulty_text_display = ["Easy", "Medium", "Hard", "Extreme"];

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        if (level == 1) {
            ctx.fillStyle = 'rgba(18, 184, 6, 0.9)';
        } else if (level == 2) {
            ctx.fillStyle = 'rgba(250, 250, 0, 0.9)';
        } else if (level == 3) {
            ctx.fillStyle = 'rgba(223, 5, 5, 0.9)';
        } else if (level == 4) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        }
        // ctx.fillStyle = 'rgba(177, 175, 175, 0.9)';
        ctx.fillRect(x - 30, y - 20, 150, 30);
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        var mode_shift_x = 1.5;
        if (level == 2 || level == 4) {
            mode_shift_x -= 11;
        }

        ctx.font = "17px Arial";
        /** Because I have the shadow effect working hear, by repeatedly drawing the text
         * over again, I can create a bolder blacker black shadow text cast behind it
         */
        var bolden_text = 5;
        for (let i = 0; i < bolden_text; i++) {
            ctx.fillStyle = 'rgb(0, 0, 0)';
            ctx.fillText(mode_difficulty_text_display[level - 1] + " mode", x + mode_shift_x, y);
        }
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fillText(mode_difficulty_text_display[level - 1] + " mode", x + mode_shift_x, y);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }

    display_mode_type(920, 610);
}

var selected_position_x = 500;
var selected_position_y = 500;
function challenge_selector_display () {
    // the selector looks like the sun, and that's deliberate

    const selector_cicle_size = 90;

    // yellow shadow add
    ctx.shadowColor = 'rgba(246, 255, 0, 0.9)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


    var bolden_text = 30;
    for (let i = 0; i < bolden_text; i++) {
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(challenge_selector_x_pos, challenge_selector_y_pos, selector_cicle_size, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(242, 255, 2, 0.1)';
        ctx.lineWidth = 1;                     // Set outline thickness
        ctx.fill();  
    }

    // yellow shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    const speed_x_and_y = 10;

    // selector will go to the right place
    if (challenge_selector_x_pos > selected_position_x) {
        challenge_selector_x_pos -= speed_x_and_y;
    }
    if (challenge_selector_y_pos > selected_position_y) {
        challenge_selector_y_pos -= speed_x_and_y
    }
    if (challenge_selector_x_pos < selected_position_x) {
        challenge_selector_x_pos += speed_x_and_y;
    }
    if (challenge_selector_y_pos < selected_position_y) {
        challenge_selector_y_pos += speed_x_and_y
    }

    // place where selector has to go
    if (type_of_challenge == 1) {
        selected_position_x = 460;
        selected_position_y = 250;
    }
    if (type_of_challenge == 2) {
        selected_position_x = 980;
        selected_position_y = 250;
    }
    if (type_of_challenge == 3) {
        selected_position_x = 970;
        selected_position_y = 480;
    }
}

function showBuildingFaithInSocietyInformation () {
    document.getElementById('building-faith-text').style.display = "block";
}

function hideBuildingFaithInSocietyInformation () {
    document.getElementById('building-faith-text').style.display = "none";
}

// starts as true, because it is once run at the start which sets it too false
var show_play_info = true;
const how_it_works_text = document.getElementById('play-info');
// run it once so that color comes into effect
show_or_hide_play_info();
function show_or_hide_play_info () {
    if (show_play_info == false) {
        show_play_info = true;
    } else {
        show_play_info = false;
    }
    
    if (show_play_info == true) {
        document.getElementById('play-info-box').style.display = "block";
    } else {
        document.getElementById('play-info-box').style.display = "none";
    }

    if (show_play_info == true) {
        how_it_works_text.textContent = "How it works";
        how_it_works_text.style.backgroundColor = 'rgb(225, 0, 0)'
    } else {
        how_it_works_text.textContent = "How it works";
        how_it_works_text.style.backgroundColor = 'rgb(0, 225, 23)'
    }

}

// starts as true, because it is once run at the start which sets it too false
var show_history_info = true;
const history_text = document.getElementById('history-info');
// run it once so that color comes into effect
show_or_hide_history();
function show_or_hide_history () {
    if (show_history_info == false) {
        show_history_info = true;
    } else {
        show_history_info = false;
    }
    
    if (show_history_info == true) {
        document.getElementById('history-info-box').style.display = "block";
    } else {
        document.getElementById('history-info-box').style.display = "none";
    }

    if (show_history_info == true) {
        history_text.textContent = "History";
        history_text.style.backgroundColor = 'rgb(225, 0, 0)'
    } else {
        history_text.textContent = "History";
        history_text.style.backgroundColor = 'rgb(140, 140, 140)'
    }
}

// starts as true, because it is once run at the start which sets it too false
var show_bible_day_contest_info = true;
const bible_day_text = document.getElementById('bible-day-contest-info');
// run it once so that color comes into effect
show_or_hide_worlds_bible_day_contest();
function show_or_hide_worlds_bible_day_contest () {
    if (show_bible_day_contest_info == false) {
        show_bible_day_contest_info = true;
    } else {
        show_bible_day_contest_info = false;
    }
    
    if (show_bible_day_contest_info == true) {
        document.getElementById('bible-day-contest-info-box').style.display = "block";
    } else {
        document.getElementById('bible-day-contest-info-box').style.display = "none";
    }

    if (show_bible_day_contest_info == true) {
        bible_day_text.textContent = "World's Bible Day Contest";
        bible_day_text.style.backgroundColor = 'rgb(225, 0, 0)'
    } else {
        bible_day_text.textContent = "World's Bible Day Contest";
        bible_day_text.style.backgroundColor = 'rgb(140, 140, 140)'
    }
}

function show_or_hide_html_elements (time_alloted_for_each_game) {
    if (home_page == 1) {
        document.getElementById('big-text').style.display = "block";
        document.getElementById('modes_names').style.display = "block";
        document.getElementById('choice1').style.display = "flex";
        document.getElementById('race-go-button').style.display = "block";
        document.getElementById('choice3').style.display = "flex";
        document.getElementById('choice4').style.display = "flex";
        document.getElementById('under-construction-text').style.display = "flex";
        document.getElementById('my-live-stats').style.display = "flex";
        document.getElementById('building-faith').style.display = "block";
        document.getElementById('play-info').style.display = "block";
        document.getElementById('history-info').style.display = "block";
        document.getElementById('bible-day-contest-info').style.display = "block";
        
        form.style.display = "none";
        question.style.display = "none";
        answer1.style.display = "none";
        answer2.style.display = "none";
        answer3.style.display = "none";
        answer4.style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "none";
        document.getElementById('continue-button').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "none";
        document.getElementById('sermon-on-the-mount').style.display = "none";
    } else if (home_page == 2) {
        document.getElementById('big-text').style.display = "none";
        document.getElementById('modes_names').style.display = "none";
        document.getElementById('choice1').style.display = "none";
        document.getElementById('race-go-button').style.display = "none";
        document.getElementById('choice3').style.display = "none";
        document.getElementById('choice4').style.display = "none";
        document.getElementById('under-construction-text').style.display = "none";
        document.getElementById('my-live-stats').style.display = "none";
        document.getElementById('building-faith').style.display = "none";
        document.getElementById('play-info').style.display = "none";
        document.getElementById('history-info').style.display = "none";
        document.getElementById('bible-day-contest-info').style.display = "none";
        
        form.style.display = "none";
        question.style.display = "none";
        answer1.style.display = "none";
        answer2.style.display = "none";
        answer3.style.display = "none";
        answer4.style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "none";
        document.getElementById('continue-button').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "none";
        document.getElementById('sermon-on-the-mount').style.display = "none";
        
    } else if (home_page == 3) {
        if (my_game.questions_wrong[0] >= max_questions_wrong_in_game || game_finished == true || ((time_alloted_for_each_game - timer) > 60)) {
            // only if I haven't gotten more than max_questions_wrong_in_game questions wrong then allow me to keep submitting answers
            form.style.display = "none";
            question.style.display = "none";
            answer1.style.display = "none";
            answer2.style.display = "none";
            answer3.style.display = "none";
            answer4.style.display = "none";
        } else {
            form.style.display = "block";
            const form_input = document.getElementById('my-answer');
            /** makes the form typable without the user having to click on it first */
            if (automatic_mobile_keyboard_pop_up == true) {
                document.getElementById('my-answer').focus();
                form_input.style.backgroundColor = 'rgb(255, 255, 255)';
            } else {
                document.getElementById('my-answer').blur();
                form_input.style.backgroundColor = 'rgb(255, 255, 255)';
            }
            question.style.display = "block";
            answer1.style.display = "block";
            answer2.style.display = "block";
            answer3.style.display = "block";
            answer4.style.display = "block";
        }
        
        document.getElementById('big-text').style.display = "none";
        document.getElementById('modes_names').style.display = "none";
        document.getElementById('choice1').style.display = "none";
        document.getElementById('race-go-button').style.display = "none";
        document.getElementById('choice3').style.display = "none";
        document.getElementById('choice4').style.display = "none";
        document.getElementById('under-construction-text').style.display = "none";
        document.getElementById('my-live-stats').style.display = "none";
        document.getElementById('play-info').style.display = "none";
        document.getElementById('history-info').style.display = "none";
        document.getElementById('bible-day-contest-info').style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "none";
        document.getElementById('continue-button').style.display = "none";
        document.getElementById('building-faith').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "none";
        document.getElementById('sermon-on-the-mount').style.display = "none";
    } else if (home_page == 4) {
        document.getElementById('big-text').style.display = "none";
        document.getElementById('modes_names').style.display = "none";
        document.getElementById('choice1').style.display = "none";
        document.getElementById('race-go-button').style.display = "none";
        document.getElementById('choice3').style.display = "none";
        document.getElementById('choice4').style.display = "none";
        document.getElementById('under-construction-text').style.display = "none";
        document.getElementById('my-live-stats').style.display = "none";
        document.getElementById('play-info').style.display = "none";
        document.getElementById('history-info').style.display = "none";
        document.getElementById('bible-day-contest-info').style.display = "none";
        
        form.style.display = "none";
        question.style.display = "none";
        answer1.style.display = "none";
        answer2.style.display = "none";
        answer3.style.display = "none";
        answer4.style.display = "none";
        
        document.getElementById('questions-i-got-wrong').style.display = "block";
        document.getElementById('continue-button').style.display = "block";
        document.getElementById('building-faith').style.display = "none";
        document.getElementById('message-on-results-page').style.display = "block";
        document.getElementById('sermon-on-the-mount').style.display = "block";
    }
}

var day_time = true;
var global_date_display;
function extra_info_and_images () {
    flag_size_x = 200;
    // ctx.drawImage(img_racing_flags, 625, 198, flag_size_x, (flag_size_x)/1.8);
    
    const date = new Date();
    const month = date.getMonth();
    /** Returns an integer, between 0 and 11, representing the month for the given date according to local time: 0 
     * for January, 1 for February, and so on */
    const day_of_month = date.getDate();
    /** Returns an integer, between 0 and 6, representing the day of the week for the given date according 
     * to local time: 0 for Sunday, 1 for Monday, 2 for Tuesday, and so on */
    const day_week = date.getDay();
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    var month_in_text = "January";
    var day_of_the_week = "Sunday";
    var real_hours = hours;
    var extra_zero = "";
    var time_of_day = "AM";

    if (day_week == 0) {
        day_of_the_week = "Sunday";
    }
    if (day_week == 1) {
        day_of_the_week = "Monday";
    }
    if (day_week == 2) {
        day_of_the_week = "Tuesday";
    }
    if (day_week == 3) {
        day_of_the_week = "Wednesday";
    }
    if (day_week == 4) {
        day_of_the_week = "Thursday";
    }
    if (day_week == 5) {
        day_of_the_week = "Friday";
    }
    if (day_week == 6) {
        day_of_the_week = "Saturday";
    }


    if (month == 0) {
        month_in_text = "January";
    }
    if (month == 1) {
        month_in_text = "February";
    }
    if (month == 2) {
        month_in_text = "March";
    }
    if (month == 3) {
        month_in_text = "April";
    }
    if (month == 4) {
        month_in_text = "May";
    }
    if (month == 5) {
        month_in_text = "June";
    }
    if (month == 6) {
        month_in_text = "July";
    }
    if (month == 7) {
        month_in_text = "August";
    }
    if (month == 8) {
        month_in_text = "September";
    }
    if (month == 9) {
        month_in_text = "October";
    }
    if (month == 10) {
        month_in_text = "November";
    }
    if (month == 11) {
        month_in_text = "December";
    }

    if (hours == 0) {
        // that's 12 AM the start of a new day
        real_hours = 12;
    } else {
        if (hours > 12) {
            // console.log(hours)
            real_hours -= 12;
        }
    }

    if (minutes < 10) {
        extra_zero = "0"
    }

    if (hours > 11) {
        time_of_day = "PM";
    } else {
        time_of_day = "AM";
    }

    function determine_whether_dark_outside_or_not_dark () {
        /* this only runs when home_page is 1, and it is used to determine whether the gradient colors
        for in the inner game to should be daylight or night light, don't want that changing mid game, that
        would look really weird
        */
        if (hours > 11) {
            // PM
            if (hours >= 21) {
                // at 9 PM or after, it is dark (night time)
                day_time = false;
            } else {
                day_time = true;
            }
        } else {
            // AM
            if (hours < 8) {
                // before 8 AM, it is still dark (night time)
                day_time = false;
            } else {
                day_time = true;
            }
        }
        // console.log(hours);

    }

    determine_whether_dark_outside_or_not_dark();

    function getDateDisplay() {
        var display_date = (day_of_the_week + ", " + month_in_text + " " +  day_of_month + ", " + year + " | " + real_hours + ":" + extra_zero + minutes + " " + time_of_day)
        return display_date;
    }

    var date_display = getDateDisplay();
    global_date_display = date_display;

    ctx.fillStyle = 'rgba(249, 248, 248, 0.8)';
    ctx.beginPath();
    ctx.roundRect(310, 655, 750, 30, 30);
    ctx.fill();

    ctx.font = "18px Arial";
    ctx.fillStyle = "rgb(0,0,0)";
    // displays date as text
    ctx.fillText(date_display, 340, 675);

    ctx.fillStyle = "rgb(0,0,0)";
    ctx.fillText("Jesus Loves You", 740, 675);


}

function draw_Background () {
    /** Logic used to change backgrounds for different home pages within the play section of Bible.io */
    if (home_page == 1) {
        ctx.drawImage(img_sky, 0, 0, 1533, 740);
    
        var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);        
        
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 191, 249, 0.3)')
        
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);


        // var gradient2 = ctx.createLinearGradient(0, 0, 0, canvas.height);
        // gradient2.addColorStop(0, 'rgba(255, 255, 255, 0.1)'); 
        // gradient2.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
        // gradient2.addColorStop(1, 'rgba(255, 255, 255, 0.1)');
        // ctx.fillStyle = gradient2;
        // ctx.fillRect(0, 0, canvas.width, canvas.height);

    } else if (home_page == 2) {
        ctx.fillStyle = 'rgb(144, 175, 184)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (home_page == 3) {
        ctx.fillStyle = 'rgb(129, 130, 132)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (home_page == 4) {
        var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, 'rgb(138, 139, 139)');     // Start color (0%)
        gradient.addColorStop(0.5, 'rgb(163, 163, 163)');
        gradient.addColorStop(1, 'rgb(223, 226, 228)');    // End color (100%)
        ctx.fillStyle = gradient;
        // ctx.fillStyle = 'rgb(72, 99, 108)';
        ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

}

var loader_parts = [];
function connectPlayers () {
    /** This will contain all the logic that is used to display images and whatever for connect players, whether
     * through world challenge or friend challenge
     * 
     * Also some important notes, when I am eventually able to connect with a player online, I will draw his or her
     * bibletar on the left hand side on the screen in top to down format, so boxes lined up vertically on the left
     * side of the screen, and my bibletar will be on the bottom right side of the screen.
     */

    // draw world background
    
    var gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgb(6, 66, 86)');     // Start color (0%)
    gradient.addColorStop(0.5, 'rgb(6, 117, 148)');
    gradient.addColorStop(1, 'rgb(11, 46, 76)');    // End color (100%)
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(144, 175, 184)';
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    function write_Out_Text_And_Boxes() {
        function searching_for_players_display() {
            var baseline_y = 570;
            var baseline_x = 520;
    
            
            var connection_color = ['rgba(4, 255, 0, 0.7)', 'rgba(255, 0, 0, 0.7)']
            
            ctx.fillStyle = connection_color[timer % connection_color.length];
            ctx.fillRect(baseline_x, baseline_y, 400, 50);
            
            // black shadow add
            ctx.shadowColor = 'rgb(8, 8, 8)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 1;
            ctx.shadowOffsetY = 1;
            
            var connection_message = ["Searching for players", "Searching for players.", "Searching for players..", "Searching for players..."]
            ctx.font = "30px Arial";
            ctx.fillStyle = 'rgb(255, 255, 255)';
            ctx.fillText(connection_message[timer % connection_message.length], baseline_x + 46, baseline_y + 33);
            
            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }

        function people_online_display() {
    
            const online_display_x_pos = 80;
            const online_display_y_pos = 553;
            const online_rect_width = 260;
            const online_rect_height = 25;
    
            // ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            // ctx.fillRect(online_display_x_pos - 2, online_display_y_pos - 2, online_rect_width + 4, online_rect_height + 4);
            // ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            // ctx.fillRect(online_display_x_pos, online_display_y_pos, online_rect_width, online_rect_height);
    
            ctx.font = "18px Arial";
            ctx.fillStyle = 'rgb(0, 0, 0)';
            if (online > 0) {
                ctx.fillText("Online: " + online, online_display_x_pos + 10, online_display_y_pos + 17);
            } else {
                ctx.fillText("OFFLINE", online_display_x_pos + 10, online_display_y_pos + 17);
            }
        }

        function header_competition_display () {
            const date = new Date();
            const month = date.getMonth();
            const day_of_month = date.getDate();

            const height_of_competition_rect_back_layer = 60;
            var gradient = ctx.createLinearGradient(0, 0, 0 , height_of_competition_rect_back_layer);
            gradient.addColorStop(0, 'rgba(0, 0, 0, 0.8)');     // Start color (0%)
            // gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.9');
            gradient.addColorStop(1, 'rgba(10, 122, 144, 0.2)');    // End color (100%)
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, height_of_competition_rect_back_layer);

            // black shadow add
            ctx.shadowColor = 'rgb(8, 8, 8)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
            var bolden_text = 5;
            for (let i = 0; i < bolden_text; i++) {
                const shadow_color = 'rgb(255, 255, 255)';
                ctx.font = "45px Arial";
                ctx.fillStyle = shadow_color;
                ctx.strokeStyle = shadow_color;
                ctx.fillText("The Worldwide Bible Race", 105, 45);

                ctx.font = "22px Arial";
                ctx.fillText(global_date_display, 1080, 25);

                ctx.drawImage(img_country, 10, 10, 80, 40);
            }

            if (month == 11 && day_of_month >= 23) {
                ctx.font = "40px Arial";
                ctx.fillText("Merry Christmas", 1150, 63);
            }
            if (month == 6) {
                ctx.font = "40px Arial";
                ctx.fillText("World's Bible Month", 1130, 63);
            }

            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }

        function search_loading_base_line (max_load_parts_allowed) {
            
            const loader_parts_width = 18;
            const loader_parts_height = (loader_parts_width/2.4);
            const Loader_parts_y_pos = 622;
            const loader_parts_speed = 3;
            const space_loading_parts_apart = (loader_parts_width * 1.5);
            
            
            ctx.fillStyle = 'rgba(124, 124, 124, 0.7)';
            ctx.fillRect(0, Loader_parts_y_pos - 2, canvas.width, loader_parts_height + 4);


            if (loader_parts.length < max_load_parts_allowed) {
                for (let i = 0; i < max_load_parts_allowed; i++) {
                    loader_parts.push(loader_parts.length * (space_loading_parts_apart));
                }
            }
            for (let i = 0; i < max_load_parts_allowed; i++) {
                const loading_parts_colors = ['rgba(255, 255, 255, 0.7)', 'rgba(251, 3, 3, 0.7)']
                ctx.fillStyle = loading_parts_colors[i % loading_parts_colors.length];
                ctx.fillRect(loader_parts[i], Loader_parts_y_pos, loader_parts_width, loader_parts_height);

                loader_parts[i] -= loader_parts_speed;

                // past the end of the screen
                var farthest_loading_part = 0;
                if (loader_parts[i] <= (0 - loader_parts_width)) {
                    // push it to the end of loading part that is farthest to the right
                    for (let j = 0; j < max_load_parts_allowed; j++) {
                        if (loader_parts[j] > farthest_loading_part) {
                            farthest_loading_part = loader_parts[j];
                        }
                    }
                    // update the loading part
                    loader_parts[i] = farthest_loading_part + (space_loading_parts_apart);

                }
            }

        }

        function show_amount_of_people_in_room () {
            var amount_of_players_to_show;
            // this is what it should always be set to
            if (my_game.num_of_people_in_room <= 1 || my_game.num_of_people_in_room == undefined) {
                amount_of_players_to_show = 1;
            } else {
                amount_of_players_to_show = my_game.num_of_people_in_room;
            }
            // this is for testing purposes just to text for bugs, it should be commented out
            // amount_of_players_to_show = 4;
            const amount_display_x_pos = 95;
            const amount_display_y_pos = 110; 
            const amount_display_height_pos = 50;

            var gradient = ctx.createLinearGradient(0, amount_display_y_pos, 0, amount_display_y_pos + amount_display_height_pos);
            const amount_color_display = [`rgba(148, 0, 0, 0.7)`, `rgba(255, 234, 0, 0.7)`, `rgba(111, 255, 0, 0.7)`, `rgba(6, 193, 0, 0.7)`];
            const amount_color_display2 = [`rgba(66, 0, 0, 0.7)`, `rgba(98, 90, 0, 0.7)`, `rgba(38, 89, 0, 0.7)`, `rgba(3, 87, 0, 0.7)`];
            const amount_message_display = ['1 player', '2 players', '3 players', '4 players'];
            
            // ctx.fillStyle = amount_color_display[my_game.num_of_people_in_room - 1];
            gradient.addColorStop(0, amount_color_display[amount_of_players_to_show - 1]);     // Start color (0%)
            gradient.addColorStop(1, amount_color_display2[amount_of_players_to_show - 1]);    // End color (100%)
            ctx.fillStyle = gradient;
            ctx.fillRect(amount_display_x_pos - 15, amount_display_y_pos, 240, amount_display_height_pos);

            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.fillRect(80, 160, 300, 420);

            ctx.font = "15px Arial";
            ctx.fillStyle = 'rgb(0, 0, 0)';
            ctx.fillText("Contestants will pop up here...", 90, 550);

            ctx.font = "25px Arial";
            ctx.fillStyle = 'rgb(255, 255, 255)';
            // black shadow add
            ctx.shadowColor = "black";
            ctx.shadowBlur = 3;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;

            var bolden_text = 3;
            for (let j = 0; j < bolden_text; j++) {
                ctx.fillText("In room: " + amount_message_display[my_game.num_of_people_in_room - 1], amount_display_x_pos, amount_display_y_pos + 30);
            }

            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        
            var y_bibletars_spacing = 110
            var y_baseline = 60;
            var x_baseline = 220;
            for (let i = 1; i < amount_of_players_to_show; i++) {
                // black shadow remove
                ctx.shadowColor = "white";
                ctx.shadowBlur = 0;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                ctx.font = "20px Arial";
                ctx.fillStyle = 'rgb(255, 255, 255)';

                // set player's name
                var players_name = my_name;
                players_name = my_game.everyones_names[i];

                // black shadow add
                ctx.shadowColor = "black";
                ctx.shadowBlur = 7;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                var bolden_text = 4;
                for (let j = 0; j < bolden_text; j++) {
                    ctx.fillText(players_name, x_baseline + 5, y_baseline + 20 + (i * y_bibletars_spacing));
                }

                // black shadow remove
                ctx.shadowColor = "white";
                ctx.shadowBlur = 0;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                function loadCountryData() {
                    img_countries = new Image();
                    var players_country_svg = "./images/country_" + my_game.countries[i] + ".svg";
                    img_countries.src = players_country_svg;
                    return img_countries;
                }
                if(img_countries_sources_game[i] == null) {
                    img_countries_sources_game[i] = loadCountryData();
                }

                // black shadow add
                ctx.shadowColor = "black";
                ctx.shadowBlur = 6;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;

                // draws countries
                var bolden_text = 2;
                for (let j = 0; j < bolden_text; j++) {
                    ctx.drawImage(img_countries_sources_game[i], x_baseline + 5, y_baseline + 60 + (i * y_bibletars_spacing) + 5, 60, 30);
                }

                // black shadow remove
                ctx.shadowColor = "white";
                ctx.shadowBlur = 0;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;
                draw_players_bibletars(i, 0);
            }
        
        }
        
        search_loading_base_line(100);
        searching_for_players_display();
        header_competition_display();
        show_amount_of_people_in_room();
        people_online_display();
    }

    const end_of_world_right_side = 3300;
    const end_of_world_left_side = -300;
    const end_of_world_bottom_side = 2300;
    const end_of_world_top_side = 0;
    const max_world_size = 5000;
    if (world_size_x < max_world_size) {
        // increase the size of the world until it's big enough
        world_size_x += world_size_increase_speed;
        world_size_y += (world_size_increase_speed/1.67);
        
        world_x_pos += (world_size_increase_speed/2);
        world_y_pos += (world_size_increase_speed/5);
    } else {
        // start searching around the world
        world_x_pos += world_speed_x;
        world_y_pos += world_speed_y;
        // for x coorindates
        if (world_x_pos > (end_of_world_right_side) && world_speed_x > 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_x *= -1;
                world_x_pos += world_speed_x;
                // console.log("end of world")
            }
            if (world_x_pos < (end_of_world_left_side) && world_speed_x < 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_x *= -1;
                world_x_pos += world_speed_x;
        }
        // for y coordinates
        if (world_y_pos > (end_of_world_bottom_side) && world_speed_y > 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_y *= -1;
                world_y_pos += world_speed_y;
                // console.log("end of world")
            }
            if (world_y_pos < (end_of_world_top_side) && world_speed_y < 0) {
                get_random_speed_and_prevent_no_speed();
                world_speed_y *= -1;
                world_y_pos += world_speed_y;
        }
    }
    function draw_World_Map () {
     // black shadow add
    ctx.shadowColor = 'rgba(8, 8, 8, 0.1)';
    ctx.shadowBlur = 200;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    var bolden_text = 15;
    for (let i = 0; i < bolden_text; i++) {
        ctx.drawImage(img_world_map, (world_x_pos * -1), (world_y_pos *-1 ), world_size_x, world_size_y);
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    }
    draw_World_Map();
    if (i_am_a_developer == true) {
        /* sometimes, the speed at which the computer runs my code is faster and sometimes it's slower, this loading box
        helps me know when that's happening */
        loadingBox();
    }
    write_Out_Text_And_Boxes();
    
    
}
// controls the speed at which the size of the world increases by
// original speed was 5
const world_size_increase_speed = 5;
var world_speed_x;
var world_speed_y;
const smaller_world = 1;
var world_size_x = (1000/smaller_world);
var world_size_y = (600/smaller_world);
var world_x_pos;
var world_y_pos;
function random_speed_based_of_initial_seed () {
    /*  controls the initial seed for speeds at which the world move left, up, right, and down during searching for players
    */
    // fastest the speed can ever go, ORIGINAL max speed was 5
    /** Alright so the way Math.random() works is by default it is range 0 to whatever you multiply it to, in our
     * case it is w_max_speed, let's say that w_max_speed equals 8, so it is range 0 to 8, then w_min_speed is w_max_speed
     * negated divided by 2 so it will be -4, so range 0 to 8 minus 4 is range -4 to positive 4
     */
    var w_max_speed = 6;
    var w_min_speed = ((w_max_speed * -1)/2);
    world_speed_x = ((Math.random() * w_max_speed) + w_min_speed);
    world_speed_y = ((Math.random() * w_max_speed) + w_min_speed);
}
function get_random_speed_and_prevent_no_speed () {
    const speed_too_slow = 0.5;
    random_speed_based_of_initial_seed();
    while (world_speed_x <= speed_too_slow && world_speed_x >= (speed_too_slow * -1) || world_speed_y <= speed_too_slow && world_speed_y >= (speed_too_slow * -1)) {
        /* the speeds should never equal 0 if it does, we need to generate a different speed as well as if the speeds are too slow */
        random_speed_based_of_initial_seed();
    }
}
function reset_size_of_world_coordinates() {
    // reset the size of the world
    world_size_x = (1000/smaller_world);
    world_size_y = (600/smaller_world);
    world_x_pos = -218;
    world_y_pos = 0;
    get_random_speed_and_prevent_no_speed();
}

async function makeA_Patch_Request_check_whether_to_clean_room() {
    /** Figures out whether I need to tell the server to clean up the room when the game has finished,
     * it was ORIGINALLY A GET REQUEST, but because that takes up too much overhead and bandwidth and
     * since I'm barely even using the data, I'm just going to go with PATCH
     */
  
  const url = server_source;

  /* for every patch request that is not "get_online" or "get_hall_of_fame" in req_data, for them
 to work properly, it needs my room and spot, and has to have a length that's longer than 4, for
 my_room and my_spot have the right value in the server */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "Nan", "Nan"];

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    
    // can leave this, after all, I want the amount of people online to always be accurate
    online = data.online;

    var my_room = (my_game.my_room - 1);

    for (let i = 0; i < my_game.everyones_names.length; i++) {
        /* if the first person in that room equals any of the names in my game room, that means
        the room needs to cleaned */
        if (data.names[0] == my_game.everyones_names[i])  {
            makePost_or_Patch_Request_issue_clean();
            break;
        }
    }
    
  } catch (error) {
    console.error('Error making PATCH request:', error);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }


}


async function makePost_or_Patch_Request_issue_clean() {
  /** issue clean to Bible.io server if necessary, resets points, bibletars, and other data to 0 or default
   * values
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "clean_room", "nan"];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);
    online = data.online;


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }
}

async function makePost_or_Patch_Request_in_game_data_edits() {
    /* Important NOTE:
    This function has become OBSOLETE and has been REPLACED WITH: web_socket_in_game_data_edits(); */
  /** edits data for everyone's points, during game, well specifically mine, everyone will do this on their side
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "points", my_game.everyones_points[0], "questions_wrong", my_game.questions_wrong[0]];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);

    online = data.online;

    var my_room = (my_game.my_room - 1);
    var my_spot = (my_game.my_spot - 1);
    // set counter to 1 so it's not changing my score
    var counter = 1;
    for (let i = 0; i < 4; i++) {
        if (i !== my_spot) {
            /* copy everyone's points and amount of questions wrong except my score and my # questions wrong 
            into our game object           
            */
           my_game.everyones_points[counter] = data.points[i];
           my_game.questions_wrong[counter] = data.questions_wrong[i];
            counter += 1;
        }
    }
    


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }
}

function web_socket_in_game_data_edits () {
    // this function replaced makePost_or_Patch_Request_in_game_data_edits
    /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const socket_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "points", my_game.everyones_points[0], "questions_wrong", my_game.questions_wrong[0]];
  try {
      socket.send(JSON.stringify(socket_data));
  } catch (error) {
    console.log("Error with sending data to server via web socket, Error: " + error);
    connect_to_a_new_web_socket();
  }
}


async function makeA_Patch_Request_to_see_waiting_room_data_frequently() {
    /* frequently called about every single second, to check what data on the server for my room 
    and enter in details onto our game object, was ORIGINALLY A GET REQUEST, but the GET
    Requests consume to much overhead and bandwidth, and I barely even use the data sent
    over the internet in the GET Request */

  const url = server_source;

/* for every patch request that is not "get_online" or "get_hall_of_fame" in req_data, for them
 to work properly, it needs my room and spot, and has to have a length that's longer than 4, for
 my_room and my_spot have the right value in the server */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "Nan", "Nan"];
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    
    // can leave this, after all, I want the amount of people online to always be accurate
    online = data.online;
    
    var my_room = (my_game.my_room - 1);
    var my_spot = (my_game.my_spot - 1);
    my_game.num_of_people_in_room = data.amount_of_people_in_room;
    my_game.room_closed = data.closed_rooms;
    
    // the new_game_wait_time could change if more people are online all of sudden, so I need to have this here
    my_game.new_game_wait_time = data.new_game_wait_time;
    
    // sets my counter to 1 that way I don't overwrite my own data, because my data is always written in index 0
    var counter = 1;
    const standard_bibletar_length = 12;
    if (my_game.num_of_people_in_room > 1) {
        /* only do this if there's more than one person in my room, otherwise robot information will
        get over written */
        /* This pulls in everyone's data from the server and writes it into our room */
        for (let i = 0; i < 4; i++) {
            if (i !== my_spot) {
                // fill in everyone's data into our game object
                my_game.questions_wrong[counter] = data.questions_wrong[i];
                my_game.everyones_points[counter] = data.points[i];
                my_game.everyones_names[counter] = data.names[i];
                my_game.countries[counter] = data.countries[i];
                for (let j = 0; j < standard_bibletar_length; j++) {
                    my_game.bibletar[counter][j] = data.bibletars[i][j];
                }
                counter += 1;
            }
        }
    }

    
  } catch (error) {
    console.error('Error making PATCH request:', error);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }


}

async function makePost_or_Patch_Request_set_room_to_closed() {
  /** sets room to closed upon a real game starting
   */
  
  /** MORE IMPORTANT NOTES:
   * Don't ever place this in requestanimationframe loop, this will overwhelm the server, you can call this,
   * max every 3 seconds
  */
 const url = server_source;
  
  
  /* element 1 tells the server which part of the object to change, element 2 tells the server what to change it to,
  you can have as many elements as you want that are necessary, but remember if you are not changing the amount
  of people online or requesting to clean up the room, player's room must come first, then player's spot, 
  and then all other additional information, */
  const req_data = ["players_room", my_game.my_room, "players_spot", my_game.my_spot, "closed_rooms", 1];
  
  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
        'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    
    const data = await response.json(); // Parse the JSON response from the server
    console.log(data);
    online = data.online;


  } catch (error) {
    console.error('Error making PATCH request:', error.message);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }
}




function start_timer() {
    const time_alloted_for_each_game = 60;

    const date = new Date();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    // console.log(seconds);
    if (seconds !== different_second) {
        //  all this stuff is called every 1 second
        different_second = seconds;
        timer += 1;
        
        /** Only called once every second, so when the timer increments by 1 */
        if (timer % 4 == 0) {
            // every four seconds move the searching world in a new random direction
            if (home_page == 2) {
                get_random_speed_and_prevent_no_speed();
            }
        }

        if (home_page == 3) {
            if (my_game.num_of_people_in_room <= 1) {
                robotPlayers(60);
            }
        }

        if (home_page == 2) {
            // searching beeping sound
            if (timer % 1 == 0) {
                // plays every 2 seconds
                sound_search_mode.play();
            }
        }

        if (game_is_prepared == false) {
            /* no requests should be sent to the server yet, data may be corrupted and incorrect */
            return;
        }
        // IMPORTANT NOTE: only server requests should be under this if statement with the return

        if (timer % 1 == 0) {
            /* it was originally every three seconds, but now I changed it to every second because
            I want the display in the room to be as accurate every second as possible, every
            3 seconds kind of ruins that accuracy, yes I know that I'm consuming more server
            energy, but it's going to be smoother and look nicer, and I'm willing to user more
            server energy for that */
            if ((time_alloted_for_each_game - timer) >= -3) {
                if (home_page == 3) {
                    if (my_game.num_of_people_in_room > 1) {
                        /* only if there's more than one person online in my room, should I actually verse 
                        real people, push my data and get there's, otherwise I'll be versing robots and
                         this function will always reset the robot's scores and consume unnecessary
                         server energy */
                         if (type_of_challenge !== 3) {
                            //  makePost_or_Patch_Request_in_game_data_edits();
                             web_socket_in_game_data_edits();
                         }
                    }
                }
            }
        }
        if (timer % 1 == 0) {
            /* make a PATCH request every second in the waiting room to check whether the room is closed and check 
            how many people are in your room and set other game start up data accordingly into our game object */
            if (home_page == 2) {
                if (type_of_challenge !== 3) {
                    makeA_Patch_Request_to_see_waiting_room_data_frequently();
                }
                // I delete it everyone second to ensure that the countries and bibletars display are always accurate
                delete_countries_and_bibletars();
            }
        }

        if (timer % 1 == 0) {
            if ((time_alloted_for_each_game - timer) > 60) {
                // 63 seconds, remember, there is a 3 second delay before game actually starts
                if (home_page == 3) {
                    /* Sometimes people join last minute and I don't have enough time to receive their
                    data such as bibletars, names, and countries, that's why I have to receive their
                    data again around the very start of the game */
                    if (type_of_challenge !== 3) {
                        makeA_Patch_Request_to_see_waiting_room_data_frequently();
                    }
                    // ensures data is accurate for last minute joins
                    delete_countries_and_bibletars();
                }
            }
        }
        
        if ((time_alloted_for_each_game - timer) < -4) {
            if (home_page == 3) {
                // must happen after all web_socket_in_game_data_edits function calls have been done
                if (type_of_challenge !== 3) {
                    makeA_Patch_Request_check_whether_to_clean_room();
                }
            }
        }
        // END OF STUFF HAPPENING EACH SECOND, WARNING!!!!
    }

    if (home_page == 2) {
        /* the game can only start once the game is prepared */
        if (timer >= my_game.new_game_wait_time || my_game.room_closed == 1 && game_is_prepared == true) {
            startGame();
            // set your room to closed
            if (type_of_challenge !== 3) {
                makePost_or_Patch_Request_set_room_to_closed();    
            }
        }
    }
}

function robotPlayers(time_alloted_for_each_game) {
    var game_time = (time_alloted_for_each_game - timer)
    if (game_time > 60) {
        // must wait until timer is equal to 60 seconds before robots start
        return;
    }
    if (game_time > 0) {
        for (let i = 1; i < my_game.everyones_points.length; i++) {
            my_game.everyones_points[i] += robot_modes[i-1];
            // console.log("Robot Player" + i + "'s Points: " + my_game.everyones_points[i])
        }
    } else {

    }
}

function display_other_game_information () {
    var y_space_over = 70;
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    const original_display_color = 'rgb(255, 255, 255)';
    ctx.font = "30px Arial";
    ctx.fillStyle = original_display_color;
    ctx.fillText("My Stats ", 1225, 110 + y_space_over);
    ctx.font = "20px Arial";
    ctx.fillStyle = original_display_color;
    ctx.fillText("Level: " + level, 1225, 150 + y_space_over);
    if (online > 0) {
        ctx.fillText("Online: " + online, 1225, 180 + y_space_over);
    } else {
        ctx.fillStyle = original_display_color;
        ctx.fillText("OFFLINE", 1225, 180 + y_space_over);
    }
    ctx.fillStyle = original_display_color;
    /** remember arrays start at zero so minus 1 for level */
    ctx.fillText("Highscore: " + my_highscores[level - 1], 1225, 210 + y_space_over);
    ctx.fillText("Points: " + my_points, 1225, 240 + y_space_over);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

function christian_cross_symbol (x, y) {
    var move_cross_y = -20;
    var move_cross_x = 0;

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    ctx.fillStyle = 'rgb(200, 144, 2)';
    ctx.fillRect(x + 50 + move_cross_x, y + 0 + move_cross_y, 25, 180);
    ctx.fillRect(x + 2 + move_cross_x, y + 40 + move_cross_y, 120, 25);
    
    ctx.font = "15px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText("Christ has set me free!", x -30, 450);


    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;


}

function display_Game_Time (time_alloted_for_each_game) {
    var game_time = (time_alloted_for_each_game - timer);

    if (game_time <= 0) {
        game_finished = true;
    }

    
    var x_baseline = 1250;
    var y_baseline = 100;

    // dark black border next to back layer for clock back layer
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(x_baseline - 53, 0, 5, height_of_grid_background);

    // clock background also edge of the game screen
    var gradient = ctx.createLinearGradient(x_baseline - 50, 0, canvas.width, 0);
    gradient.addColorStop(0, 'rgb(10, 132, 250, 0.3)');     // Start color (0%)
    gradient.addColorStop(1, 'rgb(10, 122, 144, 0.3)');    // End color (100%)
    ctx.fillStyle = gradient;
    ctx.fillRect(x_baseline - 50, 0, canvas.width, height_of_grid_background);
    
    var x_over = 0;
    if (game_time < 10) {
        x_over += 17.5;
    }

    // black shadow add
    ctx.shadowColor = 'rgba(255, 255, 255, 0.7)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var bolden_text = 3;
    for (let i = 0; i < bolden_text; i++) {
        ctx.drawImage(img_clock, x_baseline - 25, y_baseline -75, 115, 115);
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    const clock_ticker_x_pos = 1281;
    const clock_ticker_y_pos = 47.5;
    const clock_ticker_width = 3;
    const clock_ticker_height = 70;

    const date = new Date();
    const milisecond = date.getMilliseconds();
    const minute = date.getMinutes();
    var hour = ((date.getHours() + (minute/60)));
    // console.log(date.getHours());
    if (hour == 0) {
        // that's 12 AM the start of a new day
        hour = 12;
    } else {
        if (hour > 12) {
            hour -= 12;
        }
    }
    if (game_time > 60) {
        draw_clock_red_ticker(clock_ticker_x_pos, clock_ticker_y_pos, clock_ticker_width, clock_ticker_height, 60 * 6, minute * 6, hour * 30);
    } else if (game_time >= 0) {
        draw_clock_red_ticker(clock_ticker_x_pos, clock_ticker_y_pos, clock_ticker_width, clock_ticker_height, game_time * 6, minute * 6, hour * 30);
    } else {
        draw_clock_red_ticker(clock_ticker_x_pos, clock_ticker_y_pos, clock_ticker_width, clock_ticker_height, 0, minute * 6, hour * 30);
    }

    ctx.font = "60px Arial";
    

    // // drop shadow behind timer
    // ctx.fillStyle = 'rgb(0, 0, 0)';
    // if (game_time >= 0) {
    //     ctx.fillText(game_time, (x_baseline - 3) + x_over, (y_baseline + 3));
    // } else {
    //     /* there's no point of displaying negative times, just let it be zero, negative numbers should be hidden */
    //     ctx.fillText(0, (x_baseline - 3) + x_over, (y_baseline + 3));
    // }

    if (game_time > 20) {
        ctx.fillStyle = 'rgb(7, 239, 11)';
    } else if (game_time > 10) {
        ctx.fillStyle = 'rgb(255, 251, 0)';
    } else if (game_time > 5) {
        ctx.fillStyle = 'rgb(255, 157, 0)';
    } else {
        ctx.fillStyle = 'rgb(255, 0, 0)';
    }
    /* real time color, based off of how much time is left, starts green, then
     yellow, orange, then red */


        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        var bolden_text = 6;
        for (let i = 0; i < bolden_text; i++) {
            if (game_time > 60) {
                // game starts after 3 seconds, that's when the timer hits 60
                ctx.fillText(60, x_baseline + x_over, y_baseline + 3);
            } else if (game_time >= 0) {
                ctx.fillText(game_time, x_baseline + x_over, y_baseline + 3);
            } else {
                /* there's no point of displaying negative times, just let it be zero, negative numbers should be hidden */
                ctx.fillText(0, x_baseline + x_over, y_baseline + 3);
            }
        }

        
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

    display_other_game_information();
    christian_cross_symbol(x_baseline + 150, y_baseline + 160);

}

var height_of_grid_background = 460;
/**
 * just declaring it outside here, so it can be accessible for the highscore bar,
 *  note whatever number is here doesn't matter because it might be changed 
 * inside the function, draw_game_grid
 *  */ 
var wedge_height = 3;

function draw_grid_background (x_baseline) {
    // sky background
    var gradient = ctx.createLinearGradient(0, 0, 0, height_of_grid_background);

    if (day_time == true) {
        gradient.addColorStop(0, 'rgb(1, 136, 255)');     // Start color (0%)
        gradient.addColorStop(0.6, 'rgb(0, 224, 254)')
        gradient.addColorStop(1, 'rgb(104, 247, 255)');    // End color (100%)
    } else {
        gradient.addColorStop(0, 'rgb(21, 0, 63)');     // Start color (0%)
        gradient.addColorStop(1, 'rgb(255, 0, 247)');    // End color (100%)

    }
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(10, 132, 193)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);


    // moon or sun depending on time of day
    var circle_size = 50;

    function finish_sun_or_moon_drawing () {
        // ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';          // Set outline color
        ctx.lineWidth = 1;                     // Set outline thickness
        ctx.fill();  
        // ctx.stroke();
    }

    
    function draw_sun_or_moon () {
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(1180, 20, circle_size, 0, 2 * Math.PI);
        if (day_time == true) {
            // yellow shadow add
           ctx.shadowColor = 'rgb(242, 255, 2)';
           ctx.shadowBlur = 70;
           ctx.shadowOffsetX = 0;
           ctx.shadowOffsetY = 0;
           
           var bolden_text = 30;
            for (let i = 0; i < bolden_text; i++) {
                ctx.fillStyle = 'rgba(242, 255, 2, 0.1)';
                finish_sun_or_moon_drawing();
            }

            // black shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        } else {
            // yellow shadow add
           ctx.shadowColor = 'rgb(251, 251, 251)';
           ctx.shadowBlur = 70;
           ctx.shadowOffsetX = 0;
           ctx.shadowOffsetY = 0;

           var bolden_text = 30;
            for (let i = 0; i < bolden_text; i++) {
                ctx.fillStyle = 'rgba(251, 251, 251, 0.1)';
                finish_sun_or_moon_drawing();
            }


            // shadow remove
            ctx.shadowColor = "white";
            ctx.shadowBlur = 0;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 0;
        }
    }

    draw_sun_or_moon();
    

    let_it_snow();

    /* grid background | was supposed to be the white layer rectangle in the middle, although I'm going
     to remove it completely */
    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(x_baseline, 0, 920, height_of_grid_background);


}
function draw_game_grid () {

    var x_baseline = 341;
    var grid_size = 2.5;

    draw_grid_background(x_baseline);
    
    // first tick, start of the race track
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(x_baseline - 3, 0, grid_size * 3, height_of_grid_background);
    
    /**Let's not pretend that hackers don't exist, if they somehow do manage to hack the game
     * I still want it to look pretty, right? That's why I set amount_of_ticks to 1000!
    */
   var amount_of_ticks = 1000;
   
   // grid line ticks
   const end_of_grid_background = 1198;
   for (let i = 0; i < amount_of_ticks; i++) {
       ctx.fillStyle = 'rgba(253, 252, 252, 0.3)';
       const each_ticks_position = x_baseline + ((i * 500)/x_bar_divider); 
       if (each_ticks_position < end_of_grid_background) {
           // only draw the tick if it is less then the end of the grid background position
           ctx.fillRect(each_ticks_position, 0, grid_size, height_of_grid_background);
       }
    }
    
    // white wedge between end of grid and questions background
    wedge_height = 3;
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(0, height_of_grid_background - wedge_height, end_of_grid_background, wedge_height);

}

function draw_beat_highscore_bar (start_x, move_x) {
    var size_of_bar = 6;

     // black shadow add
    ctx.shadowColor = "white";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    if (i_am_a_boy == true) {
        ctx.fillStyle = 'rgb(119, 255, 0)';
    } else {
        if (i_am_a_girl == true) {
            ctx.fillStyle = 'rgb(255, 50, 194)';
        }
    }
    // only draw the highscore bar if it is less then the end of the grid background position
    const end_of_grid_background = 1198;
    const highscore_bars_position = start_x + move_x;
    if (highscore_bars_position < end_of_grid_background) {
        ctx.fillRect(highscore_bars_position, 0, size_of_bar, height_of_grid_background - wedge_height);
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
}

var sent_back_times = 0;
var already_sent_back = false;
function draw_points_as_bar_graph(y_bibletars_box_spacing, y_baseline) {
    my_game.everyones_points[0] = this_game_points;
    var bar_speed_x = 200;
    var bar_x_starting_point = 340;

    draw_beat_highscore_bar( bar_x_starting_point , ((my_highscores[level - 1] * bar_speed_x) / x_bar_divider));

    var amount_of_players_to_show;
    if (my_game.num_of_people_in_room <= 1) {
        // versing robots
        amount_of_players_to_show = 4;
    } else {
        // versing real humans
        amount_of_players_to_show = my_game.num_of_people_in_room;
    }
    for (let i = 0; i < amount_of_players_to_show; i++) {
        const each_players_points = Math.round(my_game.everyones_points[i]);
        var animate_each_point = my_game.everyone_animate_bar_x[i];

        /** 0.035, is the ORIGINAL and sweet spot for the animate_bar_x_speed variable, but now
         * our new sweet spot is 0.100
         */
        var animate_bar_x_speed = 0.100;

        /** This deals with the bar number animation stuff */
        if (my_game.everyone_animate_bar_x[i] < each_players_points) {
            my_game.everyone_animate_bar_x[i] += animate_bar_x_speed;
        }

        /* makes the end of the rectangle rounded instead of flat */
        const round_bar_graph_ends = [0, 60, 60, 0];
        

        if (each_players_points > 0) {
            // only draw the bar graph if the player's points is greater than 0
            // bar graph black color back layer
            ctx.fillStyle = 'rgb(0,0,0)';
            ctx.beginPath();
            ctx.roundRect(bar_x_starting_point , y_baseline + 10 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing) -1, ((animate_each_point * bar_speed_x) / x_bar_divider) + 1 , 60 + 2, round_bar_graph_ends);
            ctx.fill();
        }

        // black shadow add
        if (day_time == true) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        } else {
            ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
        }
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 2;

        var height_of_bar = 60;
        var y_starting_point = y_baseline + 10 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing);
        var y_ending_point = (y_starting_point + height_of_bar);

        function dead_bar_graph () {
            /** Once a player gets more than max_questions_wrong_in_game questions wrong 
             * in a game, they become a spectator, their
             * bar graph which displays their points become grey, it kind of looks like 
             * the life has been sucked out of their bar. As well as it also helps other players
             * or onlookers to know that this player or another player has lost with just a 
             * quick glance.
             */
            gradient.addColorStop(0, 'rgb(51, 51, 51)');
            gradient.addColorStop(0.5, 'rgb(252, 249, 249)');
            gradient.addColorStop(1, 'rgb(152, 150, 150)');
        }

        // real bar graph color
        if (i == 0) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < max_questions_wrong_in_game) {
                gradient.addColorStop(0, 'rgb(109, 0, 0)');
                gradient.addColorStop(0.5, 'rgb(255, 0, 0)');
                gradient.addColorStop(1, 'rgb(255, 86, 86)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(197, 11, 11)';
        } else if (i == 1) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < max_questions_wrong_in_game) {
                gradient.addColorStop(0, 'rgb(78, 0, 117)');
                gradient.addColorStop(0.5, 'rgb(170, 0, 255)');
                gradient.addColorStop(1, 'rgb(201, 94, 255)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(135, 11, 197)';
        } else if (i == 2) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < max_questions_wrong_in_game) {
                gradient.addColorStop(0, 'rgb(125, 127, 0)');
                gradient.addColorStop(0.5, 'rgb(251, 255, 0)');
                gradient.addColorStop(1, 'rgb(253, 255, 146)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(224, 249, 2)';
        } else if (i == 3) {
            var gradient = ctx.createLinearGradient(0, y_starting_point, 0, y_ending_point);
            if (my_game.questions_wrong[i] < max_questions_wrong_in_game) {
                gradient.addColorStop(0, 'rgb(0, 102, 14)');
                gradient.addColorStop(0.5, 'rgb(0, 255, 34)');
                gradient.addColorStop(1, 'rgb(126, 255, 143)');
            } else {
                dead_bar_graph();
            }
            ctx.fillStyle = gradient;
            // ctx.fillStyle = 'rgb(11, 197, 36)';
        }

        // Displays bar graph
        if (each_players_points > 0) {
            // only draw the bar graph if the player's points is greater than 0
            ctx.beginPath();
            ctx.roundRect(bar_x_starting_point , y_starting_point, ((animate_each_point * bar_speed_x) / x_bar_divider) , height_of_bar, round_bar_graph_ends);
            ctx.fill();
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // Display Numbers
        ctx.font = "50px Arial";
        /* Note: Math.abs ensure the negative signs are ignored
        moving the numbers back based off of it's length, or else, the end of the
        number will slide off the bar graph (lengthOfPointsNum) once it gets to higher digits */
        const lengthOfPointsNum = Math.abs(each_players_points).toString().length;
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        const num_display_p_back = 20;
        const final_placement_x_pos_for_numbers_on_bar = (bar_x_starting_point - num_display_p_back) + (-1 * (lengthOfPointsNum * 30)) + ((animate_each_point * bar_speed_x) / x_bar_divider);
        const final_placement_ignoring_digits_push_back = (bar_x_starting_point - num_display_p_back) -30 + ((animate_each_point * bar_speed_x) / x_bar_divider);

        // points must be greater than 0 and past the starting track for ticks to be shown
        if (each_players_points > 0 && (final_placement_ignoring_digits_push_back) > 320) {
            // only write down the player's points if it is greater than 0
            ctx.fillStyle = 'rgb(8, 8, 8)';
            ctx.fillText(each_players_points, final_placement_x_pos_for_numbers_on_bar, y_baseline + 55 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing));
            if (my_game.questions_wrong[i] < max_questions_wrong_in_game) {
                ctx.fillStyle = 'rgb(255, 255, 255)';
            } else {
                ctx.fillStyle = 'rgb(251, 5, 5)';
            }
            ctx.fillText(each_players_points, final_placement_x_pos_for_numbers_on_bar + 3, y_baseline + 55 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing) -1);
        }
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;



        var size_of_bar = ((animate_each_point * bar_speed_x) / x_bar_divider);
        const end_of_game_screen_bar_mark = 857;
        if (size_of_bar > end_of_game_screen_bar_mark) {
            /* send bar graph back to it passes the end of game screen land mark */
            if (already_sent_back == false) {
                /* might happen more than one time because x_bar_divider takes time to get 
                it back enough before the outer if statement is no longer true */
                sent_back_times += 1;
                already_sent_back = true;
            }
        }

    }

    // makes smooth camera bar graph go back
    const divide_bar_speed = 0.03;
    // x_bar_divider starts at 1, but sent_back_times starts at 0, that's why I did + 1
    const exponential_growth_bar_num = 2;
    const exponential_sent_back_times = ((sent_back_times + 1) **exponential_growth_bar_num);
    if (x_bar_divider < (exponential_sent_back_times)) {
        x_bar_divider += divide_bar_speed;
        // console.log("x_bar_diver:" + x_bar_divider);
        // console.log("Sent back times: " + (sent_back_times + 1));
    } else {
        // once we're finished
        already_sent_back = false;
    }
}

var object_to_use = my_game;
var print_corrupted_image_alert = 0;
function draw_players_bibletars(index_loop, unchanged_loop) {
    /** This function draws the background, face, shirt, eyes, and etc for each player that playing
     * in my game
     */


    function load_bibletar_data(bibletar_part) {
        /** load new data into an array */
        img_background = new Image();
        img_face = new Image();
        img_shirt = new Image();
        img_glasses = new Image();
        img_hats = new Image();
        img_eyes = new Image();
        img_eyebrows = new Image();
        img_noses = new Image();
        img_mouths = new Image();
        img_hair = new Image();
        img_freckles = new Image();
        img_prevent_bug = new Image();

        /** Have to recalculate the src link based off of their bibletar which is 
         * their bibletar svg
         */
        if (home_page == 1) {
            object_to_use = friends;
        } else {
            object_to_use = my_game;
        }

        img_background.src = "./images/background" + object_to_use.bibletar[index_loop][1] + ".svg";
        img_eyes.src = "./images/eyes" + object_to_use.bibletar[index_loop][6] + ".svg";
        img_noses.src = "./images/noses" + object_to_use.bibletar[index_loop][8] + ".svg";
        img_freckles.src = "./images/freckles" + object_to_use.bibletar[index_loop][11] + ".svg";
        if (object_to_use.bibletar[index_loop][0] == 1) {
            /** it is a boy */
            img_face.src = "./images/face_men" + object_to_use.bibletar[index_loop][2] + ".svg";
            img_shirt.src = "./images/shirt_men" + object_to_use.bibletar[index_loop][3] + ".svg";
            img_glasses.src = "./images/glasses_men" + object_to_use.bibletar[index_loop][4] + ".svg";
            img_hats.src = "./images/hats_men" + object_to_use.bibletar[index_loop][5] + ".svg";
            img_eyebrows.src = "./images/eyebrows_men" + object_to_use.bibletar[index_loop][7] + ".svg";
            img_mouths.src = "./images/mouths_men" + object_to_use.bibletar[index_loop][9] + ".svg";
            img_hair.src = "./images/hair_men" + object_to_use.bibletar[index_loop][10] + ".svg";
        } else {
            if (object_to_use.bibletar[index_loop][0] == 2) {
                /** it is a girl */
                img_face.src = "./images/face_women" + object_to_use.bibletar[index_loop][2] + ".svg";
                img_shirt.src = "./images/shirt_women" + object_to_use.bibletar[index_loop][3] + ".svg";
                img_glasses.src = "./images/glasses_women" + object_to_use.bibletar[index_loop][4] + ".svg";
                img_hats.src = "./images/hats_women" + object_to_use.bibletar[index_loop][5] + ".svg";
                img_eyebrows.src = "./images/eyebrows_women" + object_to_use.bibletar[index_loop][7] + ".svg";
                img_mouths.src = "./images/mouths_women" + object_to_use.bibletar[index_loop][9] + ".svg";
                img_hair.src = "./images/hair_women" + object_to_use.bibletar[index_loop][10] + ".svg";
            }
        }
        img_prevent_bug.src = "./images/hair_men" + 1 + ".svg";

        if (bibletar_part == 1) {
            return img_background;
        }
        if (bibletar_part == 2) {
            return img_face;
        }
        if (bibletar_part == 3) {
            return img_shirt;
        }
        if (bibletar_part == 4) {
            return img_glasses;
        }
        if (bibletar_part == 5) {
            return img_hats;
        }
        if (bibletar_part == 6) {
            return img_eyes;
        }
        if (bibletar_part == 7) {
            return img_eyebrows;
        }
        if (bibletar_part == 8) {
            return img_noses;
        }
        if (bibletar_part == 9) {
            return img_mouths;
        }
        if (bibletar_part == 10) {
            return img_hair;
        }
        if (bibletar_part == 11) {
            return img_freckles;
        }
        if (bibletar_part == 12) {
            return img_prevent_bug;
        }

    }
    // end of load_bibletar_data function

    /** put data into the right index in the array */
    if(img_background_sources[index_loop] == null) {
            img_background_sources[index_loop] = load_bibletar_data(1);
    }
    if(img_face_sources[index_loop] == null) {
            img_face_sources[index_loop] = load_bibletar_data(2);
    }
    if(img_shirt_sources[index_loop] == null) {
            img_shirt_sources[index_loop] = load_bibletar_data(3);
    }
    if(img_glasses_sources[index_loop] == null) {
            img_glasses_sources[index_loop] = load_bibletar_data(4);
    }
    if(img_hats_sources[index_loop] == null) {
            img_hats_sources[index_loop] = load_bibletar_data(5);
    }
    if(img_eyes_sources[index_loop] == null) {
            img_eyes_sources[index_loop] = load_bibletar_data(6);
    }
    if(img_eyebrows_sources[index_loop] == null) {
            img_eyebrows_sources[index_loop] = load_bibletar_data(7);
    }
    if(img_noses_sources[index_loop] == null) {
            img_noses_sources[index_loop] = load_bibletar_data(8);
    }
    if(img_mouths_sources[index_loop] == null) {
            img_mouths_sources[index_loop] = load_bibletar_data(9);
    }
    if(img_hair_sources[index_loop] == null) {
            img_hair_sources[index_loop] = load_bibletar_data(10);
    }
    if(img_freckles_sources[index_loop] == null) {
            img_freckles_sources[index_loop] = load_bibletar_data(11);
    }
    if(img_prevent_bug_sources[index_loop] == null) {
            img_prevent_bug_sources[index_loop] = load_bibletar_data(12);
    }
    

    var he_is_a_boy = false;
    var he_is_a_girl = false;
    if (object_to_use.bibletar[index_loop][0] == 1) {
        he_is_a_boy = true;
    } else {
        if (object_to_use.bibletar[index_loop][0] == 2) {
            he_is_a_girl = true;
        }
    }

    /**The data has been stored now you can start using it */
    function resizeImageByPixels_and_draw (what_to_draw, x_pos_ribp, y_pos_ribp, pixel_size, type_of_drawing) {
        /** be careful there is a different between "=" and "+=" using the other the wrong can be CATASTROPHIC
         * for players, with the current code design, increase_width_by is the only thing that should
         * use "=" and not "-=" or "+=" !!!
         */
        my_pixels_height = pixel_size;
        var increase_width_by = 0;
        /* specific drawing is based to get the number that goes between the type of drawing whether
        background, hats, shirt, and etc and between the ".svg" so for instance hats_men3.svg or
        background25.svg, I am getting the number based between the type of drawing and the ".svg" this
        helps me access the actual drawing, not just based off of visible placement in the closet 
        or in the shop, but the actual number of the svg which never changes  
        */

        /** It is important to note that the way specific_drawing in accounts.js and shop.js is
         * exactly the same, it gets the correct svg number, but the detection method is different
         * in shop.js it calls the function detect_specific_drawing(specific_drawing, type_of_drawing);
         *  and goes through some complex math structure using different variables and searching through
         * an array of arrays, but here, it's all made simple, with the creation of my_bibletar_svg which
         * is based off of a complex math engine I designed in shop.js, I am easily able to detect the
         * svg number and get the specific drawing.
         * 
         */
        var specific_drawing = object_to_use.bibletar[index_loop][type_of_drawing];

        // over here I resize the width based off of the given height
        // background
        if (type_of_drawing == 1) {
            increase_width_by = 1.2;
        }
        //face
        if (type_of_drawing == 2) {
            increase_width_by = 1.1;
        }
        // shirt
        if (type_of_drawing == 3) {
            // default
            increase_width_by = 1.7;

            if (he_is_a_boy == true) {
                if (specific_drawing >= 18 && specific_drawing <= 20) {
                    my_pixels_height += 15;
                    x_pos_ribp -= 1;
                    y_pos_ribp -= 7;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 21 || specific_drawing >= 23 && specific_drawing <= 26) {
                    my_pixels_height += 0;
                    x_pos_ribp -= 3;
                    y_pos_ribp += 0;
                    increase_width_by = 1.8;
                }
                 if (specific_drawing == 22) {
                    my_pixels_height += 10;
                    x_pos_ribp -= 4;
                    y_pos_ribp += 0;
                    increase_width_by = 1.65;
                }
                if (specific_drawing >= 27 && specific_drawing <= 29) {
                    my_pixels_height += 0;
                    x_pos_ribp -= 5;
                    y_pos_ribp += 0;
                    increase_width_by = 1.8;
                }
                if (specific_drawing >= 38 && specific_drawing <= 62 || specific_drawing == 30) {
                     my_pixels_height += 15;
                     x_pos_ribp += -6;
                     y_pos_ribp -= 10;
                     increase_width_by = 1.60;
                }
                if (specific_drawing >= 58 && specific_drawing <= 62) {
                     my_pixels_height -= 10;
                     x_pos_ribp += 2;
                     y_pos_ribp += 6;
                     increase_width_by = 1.7;
                }
                if (specific_drawing >= 69 && specific_drawing <= 74) {
                    my_pixels_height += 15;
                    x_pos_ribp += -11;
                    y_pos_ribp -= 10;
                    increase_width_by = 1.65;
                }
                if (specific_drawing == 82) {
                    my_pixels_height += 5;
                    x_pos_ribp -= 6;
                    y_pos_ribp -= 7;
                    increase_width_by = 1.76;
                }
                if (specific_drawing == 85) {
                    my_pixels_height += 50;
                    x_pos_ribp -= 2;
                    y_pos_ribp -= 52;
                    increase_width_by = 1.16;
                }
            } else {
                if (he_is_a_girl == true ) {
                    if (specific_drawing == 2) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 8.5;
                        y_pos_ribp -= 5;
                        increase_width_by = 1.75;
                    }
                    if (specific_drawing == 27) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 8.5;
                        y_pos_ribp -= 5;
                        increase_width_by = 1.75;
                    }
                    if (specific_drawing == 28) {
                        my_pixels_height += 5;
                        x_pos_ribp += -2;
                        y_pos_ribp -= 4;
                        increase_width_by = 1.7;
                    }
                }
            }
        }
        // glasses
        if (type_of_drawing == 4) {
            // default
            my_pixels_height -= 11.9;
            x_pos_ribp -= 62;
            y_pos_ribp -= 37;
            increase_width_by = 4.0;
            if (i_am_a_boy == true ) {
                if (specific_drawing == 45 || specific_drawing == 46) {
                    my_pixels_height += 34;
                    increase_width_by = 2.1;
                    y_pos_ribp -= 4;
                }
                if (specific_drawing == 60 || specific_drawing == 61) {
                    my_pixels_height += 140;
                    x_pos_ribp -= 18;
                    y_pos_ribp -= 53;
                    increase_width_by = 0.9;
                }
            } else {
                if (i_am_a_girl == true) {
                    if (specific_drawing == 22) {
                        my_pixels_height += 140;
                        x_pos_ribp -= 18;
                        y_pos_ribp -= 53;
                        increase_width_by = 0.9;
                }
                }
            }
        }
        // hats
       if (type_of_drawing == 5) {
            increase_width_by += 2.0;
            if (he_is_a_boy == true) {
                if (specific_drawing >= 1 && specific_drawing <= 8) {
                    // caps
                    my_pixels_height += 11;
                    x_pos_ribp -= 93;
                    y_pos_ribp -= 10;
                    increase_width_by = 3.0;
                }
                if (specific_drawing >= 9 && specific_drawing <= 17) {
                    my_pixels_height += 21;
                    x_pos_ribp -= 96.5;
                    y_pos_ribp -= 40;
                    increase_width_by = 3.0;
                }
                if (specific_drawing >= 18 && specific_drawing <= 22) {
                    my_pixels_height += 21;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 40;
                    increase_width_by = 3.0;
                }
                if (specific_drawing == 23) {
                    my_pixels_height += 121;
                    x_pos_ribp -= 100.5;
                    y_pos_ribp -= 140;
                    increase_width_by = 1.3;
                }
                if (specific_drawing == 24) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 67;
                    increase_width_by = 1.3;
                }
                if (specific_drawing >= 25 && specific_drawing <= 27 || specific_drawing == 31) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 95.5;
                    y_pos_ribp -= 77;
                    increase_width_by = 1.95;
                }
                if (specific_drawing == 28) {
                    my_pixels_height += 90;
                    x_pos_ribp -= 98.5;
                    y_pos_ribp -= 107;
                    increase_width_by = 1.55;
                }
                if (specific_drawing == 29) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 88.5;
                    y_pos_ribp -= 78;
                    increase_width_by = 1.75;
                }
                if (specific_drawing == 30 || specific_drawing >= 32 && specific_drawing <= 39) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 99.5;
                    y_pos_ribp -= 37;
                    increase_width_by = 3.15;
                }
                if (specific_drawing >= 40 && specific_drawing <= 42) {
                    my_pixels_height += 180;
                    x_pos_ribp -= 109.5;
                    y_pos_ribp -= 52;
                    increase_width_by = 1.25;
                }
                if (specific_drawing == 44) {
                    my_pixels_height += 160;
                    x_pos_ribp -= 70.5;
                    y_pos_ribp -= 45;
                    increase_width_by = 0.80;
                }
                if (specific_drawing == 43 || specific_drawing >= 45 && specific_drawing <= 48) {
                    my_pixels_height += 150;
                    x_pos_ribp -= 95.5;
                    y_pos_ribp -= 20;
                    increase_width_by = 1.1;
                }
                if (specific_drawing >= 49 && specific_drawing <= 53) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 67.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 2.3;
                }
                if (specific_drawing >= 54 && specific_drawing <= 57) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 67.5;
                    y_pos_ribp -= 75;
                    increase_width_by = 1.4;
                }
                if (specific_drawing >= 58 && specific_drawing <= 65) {
                    my_pixels_height += 25;
                    x_pos_ribp -= 77.5;
                    y_pos_ribp -= 30;
                    increase_width_by = 2.4;
                }
                if (specific_drawing >= 66 && specific_drawing <= 67) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 84.5;
                    y_pos_ribp -= 72;
                    increase_width_by = 1.7;
                }
                if (specific_drawing >= 68 && specific_drawing <= 71) {
                    my_pixels_height += -20;
                    x_pos_ribp -= 56.5;
                    y_pos_ribp -= -12;
                    increase_width_by = 4.7;
                }
                if (specific_drawing >= 72 && specific_drawing <= 73) {
                    my_pixels_height += 50;
                    x_pos_ribp -= 62.5;
                    y_pos_ribp -= 59;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 74) {
                    my_pixels_height += 60;
                    x_pos_ribp -= 97.5;
                    y_pos_ribp -= 67;
                    increase_width_by = 1.9;
                }
                if (specific_drawing == 75) {
                    my_pixels_height += 130;
                    x_pos_ribp -= 102.5;
                    y_pos_ribp -= 60;
                    increase_width_by = 1.2;
                }
                if (specific_drawing >= 76 && specific_drawing <= 77) {
                    my_pixels_height += 20;
                    x_pos_ribp -= 108.5;
                    y_pos_ribp -= 30;
                    increase_width_by = 3.5;
                }
                if (specific_drawing == 78) {
                    my_pixels_height += 130;
                    x_pos_ribp -= 69.5;
                    y_pos_ribp -= 22;
                    increase_width_by = 0.9;
                }
                if (specific_drawing == 79) {
                    my_pixels_height += 30;
                    x_pos_ribp -= 43.5;
                    y_pos_ribp -= 53;
                    increase_width_by = 1.4;
                }
                if (specific_drawing >= 80 && specific_drawing <= 82) {
                    my_pixels_height += 40;
                    x_pos_ribp -= 60.5;
                    y_pos_ribp -= 45;
                    increase_width_by = 1.6;
                }
                if (specific_drawing >= 83 && specific_drawing <= 95) {
                        my_pixels_height += 38;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 42;
                        increase_width_by = 1.7;
                }
                if (specific_drawing >= 96 && specific_drawing <= 104) {
                        my_pixels_height += 8;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 12;
                        increase_width_by = 2.5;
                }
                if (specific_drawing >= 105 && specific_drawing <= 109) {
                        my_pixels_height += 98;
                        x_pos_ribp -= 53.0;
                        y_pos_ribp -= 112;
                        increase_width_by = 0.9;
                }
                if (specific_drawing >= 110 && specific_drawing <= 111) {
                        my_pixels_height += 48;
                        x_pos_ribp -= 96.0;
                        y_pos_ribp -= 30;
                        increase_width_by = 2.4;
                }
                if (specific_drawing == 112) {
                        my_pixels_height += 38;
                        x_pos_ribp -= 60.0;
                        y_pos_ribp -= 40;
                        increase_width_by = 1.6;
                }
                if (specific_drawing == 113) {
                        my_pixels_height += 48;
                        x_pos_ribp -= 66.0;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.6;
                }
                if (specific_drawing >= 114 && specific_drawing <= 120) {
                        my_pixels_height += 28;
                        x_pos_ribp -= 91.0;
                        y_pos_ribp -= 34;
                        increase_width_by = 2.7;
                }
                if (specific_drawing >= 121 && specific_drawing <= 127) {
                        my_pixels_height += 168;
                        x_pos_ribp -= 94.5;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 128 && specific_drawing <= 129) {
                        my_pixels_height += 248;
                        x_pos_ribp -= 85.5;
                        y_pos_ribp -= 105;
                        increase_width_by = 0.7;
                }
                if (specific_drawing == 130) {
                        my_pixels_height += 178;
                        x_pos_ribp -= 84.5;
                        y_pos_ribp -= 25;
                        increase_width_by = 0.85;
                }
                if (specific_drawing == 132) {
                        my_pixels_height += 68;
                        x_pos_ribp -= 65.5;
                        y_pos_ribp -= 75;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 133 && specific_drawing <= 136) {
                        my_pixels_height += 98;
                        x_pos_ribp -= 97.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.5;
                }
                if (specific_drawing >= 137 && specific_drawing <= 140) {
                        my_pixels_height += 123;
                        x_pos_ribp -= 98.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 141 && specific_drawing <= 144) {
                        my_pixels_height += 15;
                        x_pos_ribp -= 43.5;
                        y_pos_ribp += 145;
                        increase_width_by = 1.8;
                }
                if (specific_drawing >= 145 && specific_drawing <= 148) {
                        my_pixels_height -= 13;
                        x_pos_ribp -= 78.5;
                        y_pos_ribp += 80;
                        increase_width_by = 5.0;
                }
                if (specific_drawing >= 149 && specific_drawing <= 152) {
                        my_pixels_height += 133;
                        x_pos_ribp -= 76.5;
                        y_pos_ribp += 76;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 153 && specific_drawing <= 161) {
                        my_pixels_height += 90;
                        x_pos_ribp -= 96.5;
                        y_pos_ribp -= 10;
                        increase_width_by = 1.6;
                }
                if (specific_drawing >= 163 && specific_drawing <= 166) {
                        my_pixels_height += 160;
                        x_pos_ribp -= 90.5;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.0;
                }
                if (specific_drawing >= 167 && specific_drawing <= 169) {
                        my_pixels_height += 160;
                        x_pos_ribp -= 122.5;
                        y_pos_ribp -= 23;
                        increase_width_by = 1.3;
                }
                if (specific_drawing >= 170 && specific_drawing <= 172) {
                        my_pixels_height += 230;
                        x_pos_ribp -= 111.5;
                        y_pos_ribp -= 20;
                        increase_width_by = 0.9;
                }
                if (specific_drawing == 173) {
                        my_pixels_height += 225;
                        x_pos_ribp -= 94.5;
                        y_pos_ribp -= 15;
                        increase_width_by = 0.8;
                }
                if (specific_drawing == 174) {
                        my_pixels_height += 40;
                        x_pos_ribp -= 78.5;
                        y_pos_ribp -= 48;
                        increase_width_by = 2.0;
                }
                if (specific_drawing == 175) {
                        my_pixels_height += 30;
                        x_pos_ribp -= 69.5;
                        y_pos_ribp -= 38;
                        increase_width_by = 2.0;
                }
                if (specific_drawing == 176 || specific_drawing == 177) {
                        my_pixels_height += 90;
                        x_pos_ribp -= 74.5;
                        y_pos_ribp -= 98;
                        increase_width_by = 1.25;
                }
                if (specific_drawing == 178) {
                        my_pixels_height += 225;
                        x_pos_ribp -= 72.5;
                        y_pos_ribp -= 118;
                        increase_width_by = 0.65;
                }
                if (specific_drawing >= 179 && specific_drawing <= 180) {
                        my_pixels_height += 35;
                        x_pos_ribp -= 66.5;
                        y_pos_ribp -= 37;
                        increase_width_by = 1.9;
                }
                if (specific_drawing >= 183 && specific_drawing <= 187) {
                        my_pixels_height += 15;
                        x_pos_ribp -= 24.5;
                        y_pos_ribp -= 37;
                        increase_width_by = 1.2;
                }
                if (specific_drawing >= 190 && specific_drawing <= 193) {
                        my_pixels_height += 75;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 78;
                        increase_width_by = 1.2;
                }
                if (specific_drawing >= 195 && specific_drawing <= 197) {
                        my_pixels_height += 275;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 88;
                        increase_width_by = 0.8;
                }
            } else {
                if (he_is_a_girl == true) {
                    /** replace bibletar_hats with specific_drawing, I upgraded detection skills, this
                     * variable is more accurate and yes, it knows whether it is for hats, glasses or 
                     * shirt, and etc
                     */
                    // default 
                    increase_width_by = 1.4;
                    if (specific_drawing > 1 && specific_drawing <= 3) {
                        my_pixels_height += 0;
                        x_pos_ribp += 0;
                        y_pos_ribp += 0;
                        increase_width_by = 1.4;
                    }
                    if (specific_drawing == 4) {
                        my_pixels_height += 76;
                        x_pos_ribp -= 62.5;
                        y_pos_ribp -= 83;
                        increase_width_by = 1.2;
                    }
                    if (specific_drawing >= 5 && specific_drawing <= 7) {
                        my_pixels_height += 11;
                        x_pos_ribp -= 93;
                        y_pos_ribp -= 10;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 8 && specific_drawing <= 9) {
                        my_pixels_height += 25;
                        x_pos_ribp -= 62;
                        y_pos_ribp -= 35;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing == 10) {
                        my_pixels_height += 55;
                        x_pos_ribp -= 57;
                        y_pos_ribp -= 62;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing >= 11 && specific_drawing <= 13) {
                        my_pixels_height += 155;
                        x_pos_ribp -= 117;
                        y_pos_ribp -= 32;
                        increase_width_by = 1.4;
                    }
                    if (specific_drawing == 14) {
                        my_pixels_height += 20;
                        x_pos_ribp -= 95;
                        y_pos_ribp -= 32;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 15 && specific_drawing <= 16) {
                        my_pixels_height += 10;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 22;
                        increase_width_by = 2.7;
                    }
                    if (specific_drawing == 17) {
                        my_pixels_height += 50;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 62;
                        increase_width_by = 1.6;
                    }
                    if (specific_drawing == 18) {
                        my_pixels_height += 100;
                        x_pos_ribp -= 63;
                        y_pos_ribp -= 112;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 19 && specific_drawing <= 20) {
                        my_pixels_height += 120;
                        x_pos_ribp -= 78;
                        y_pos_ribp -= 40;
                        increase_width_by = 1.1;
                    }
                    if (specific_drawing >= 21 && specific_drawing <= 22) {
                        my_pixels_height += 120;
                        x_pos_ribp -= 98;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing == 23) {
                        my_pixels_height += 140;
                        x_pos_ribp -= 111;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.3;
                    }
                    if (specific_drawing == 24) {
                        my_pixels_height += 230;
                        x_pos_ribp -= 111;
                        y_pos_ribp -= 20;
                        increase_width_by = 0.9;
                    }
                    if (specific_drawing >= 25 && specific_drawing <= 34) {
                        my_pixels_height += 45;
                        x_pos_ribp -= 67;
                        y_pos_ribp -= 50;
                        increase_width_by = 1.7;
                    }
                    if (specific_drawing == 35) {
                        my_pixels_height += 25;
                        x_pos_ribp -= 73;
                        y_pos_ribp -= 35;
                        increase_width_by = 2.3;
                    }
                    if (specific_drawing == 36) {
                        my_pixels_height += 275;
                        x_pos_ribp -= 63.5;
                        y_pos_ribp -= 90;
                        increase_width_by = 0.8;
                    }
                    if (specific_drawing == 37) {
                        my_pixels_height += 20;
                        x_pos_ribp -= 63;
                        y_pos_ribp -= 30;
                        increase_width_by = 2.25;
                    }
                    if (specific_drawing == 38) {
                        my_pixels_height += 5;
                        x_pos_ribp -= 70;
                        y_pos_ribp -= 5;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing >= 39 && specific_drawing <= 41) {
                        my_pixels_height += 40;
                        x_pos_ribp -= 200;
                        y_pos_ribp -= 40;
                        increase_width_by = 5.0;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 44) {
                        my_pixels_height += 80;
                        x_pos_ribp -= 175;
                        y_pos_ribp -= 85;
                        increase_width_by = 3.0;
                    }
                    if (specific_drawing == 45) {
                        my_pixels_height += 100;
                        x_pos_ribp -= 35;
                        y_pos_ribp -= 65;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 46 && specific_drawing <= 48) {
                        my_pixels_height += 150;
                        x_pos_ribp -= 135;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.5;
                    }
                    if (specific_drawing >= 49 && specific_drawing <= 51) {
                        my_pixels_height += 45;
                        x_pos_ribp -= 125;
                        y_pos_ribp -= 50;
                        increase_width_by = 2.9;
                    }
                }
            }
        }
        // eyes
        if (type_of_drawing == 6) {
            increase_width_by = 4.8;
            x_pos_ribp += 2;
        }
        // eyebrows
        if (type_of_drawing == 7) {
            increase_width_by = 8.3;
        }
        // noses
        if (type_of_drawing == 8) {
            /**sometimes need to add a default so that other coders are developers don't think the nose
             * has disappeared or some of my other code isn't working
             */
            // default
            increase_width_by = 0.5;
            if (specific_drawing == 1 || specific_drawing == 2) {
                increase_width_by = 0.5;
            }
            if (specific_drawing == 3) {
                my_pixels_height += 3;
                increase_width_by = 0.4;
            }
            if (specific_drawing == 4) {
                my_pixels_height -= 18;
                x_pos_ribp += 0;
                y_pos_ribp += 10;
                increase_width_by = 2.0;
            }
            if (specific_drawing == 6) {
                my_pixels_height -= 4;
                x_pos_ribp -= 5;
                y_pos_ribp += 3;
                increase_width_by = 1.0;
            }
            if (specific_drawing == 8) {
                my_pixels_height += 0;
                x_pos_ribp -= 3;
                y_pos_ribp += 0;
                increase_width_by = 1.0;
            }
            if (specific_drawing == 9) {
                my_pixels_height -= 15;
                x_pos_ribp += 3;
                y_pos_ribp += 13;
                increase_width_by = 0.7;
            }
            if (specific_drawing == 10) {
                my_pixels_height += 0;
                x_pos_ribp += 2;
                y_pos_ribp += 0;
                increase_width_by = 0.44;
            }
            if (specific_drawing == 11 || specific_drawing == 12) {
                my_pixels_height -= 15;
                x_pos_ribp -= 0;
                y_pos_ribp += 13;
                increase_width_by = 1.7;
            }
        }
        // mouths
        if (type_of_drawing == 9) {
            increase_width_by = 3.3;
        }
        // hair
        if (type_of_drawing == 10) {
            /* because depending on the type of hair especially girls hairs, resizing shapes will have to 
            differ by a lot, it will be based off of 2 things, whether the player is male or female as well
            as off of the variable bibletar_hair, it's not just resizing the width that needs to take
            place but in some scenarios even the height as well,
            as of the UPGRADE that took place on August 31, 2026, I will no longer be using the variable bibletar_hair, 
            I will be using the variable specific_drawing */
            if (he_is_a_boy == true) {
                increase_width_by = 3.0;
                if (specific_drawing >= 10 && specific_drawing <= 14) {
                    my_pixels_height += 6;
                    x_pos_ribp -= 20;
                    y_pos_ribp += 7;
                    increase_width_by = 3.1;
                }
                if (specific_drawing >= 15 && specific_drawing <= 20) {
                    my_pixels_height += 65;
                    x_pos_ribp -= 13;
                    y_pos_ribp -= 12;
                    increase_width_by = 1.5;
                }
                if (specific_drawing >= 21 && specific_drawing <= 28) {
                    my_pixels_height += 10;
                    x_pos_ribp -= 4.5;
                    y_pos_ribp -= 0;
                    increase_width_by = 2.6;
                }
                if (specific_drawing >= 36 && specific_drawing <= 42) {
                    my_pixels_height += 27;
                    x_pos_ribp -= 4.5;
                    y_pos_ribp -= 20;
                    increase_width_by = 2.0;
                }
                if (specific_drawing >= 43 && specific_drawing <= 49) {
                    my_pixels_height += 13;
                    x_pos_ribp -= 13.5;
                    y_pos_ribp -= -8;
                    increase_width_by = 2.8;
                }
                if (specific_drawing >= 50 && specific_drawing <= 56) {
                    my_pixels_height += 35;
                    x_pos_ribp -= 48.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.5;
                }
                if (specific_drawing == 57) {
                    my_pixels_height += 63;
                    x_pos_ribp -= 15.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 1.53;
                }
                if (specific_drawing >= 58 && specific_drawing <= 63) {
                    my_pixels_height += 63;
                    x_pos_ribp -= 11.5;
                    y_pos_ribp -= 25;
                    increase_width_by = 1.5;
                }
                if (specific_drawing == 64) {
                    my_pixels_height += 33;
                    x_pos_ribp -= 25.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.2;
                }
                if (specific_drawing >= 65 && specific_drawing <= 70) {
                    my_pixels_height += 43;
                    x_pos_ribp -= 25.5;
                    y_pos_ribp -= 5;
                    increase_width_by = 2.0;
                }
                if (specific_drawing == 71 || specific_drawing == 72 || specific_drawing == 74 || specific_drawing == 76) {
                    my_pixels_height += -20;
                    x_pos_ribp -= -13;
                    y_pos_ribp -= -115;
                    increase_width_by = 4.9;
                }
                if (specific_drawing == 73 || specific_drawing == 75 || specific_drawing == 77) {
                    my_pixels_height += 90;
                    x_pos_ribp -= 8;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.1;
                }
                if (specific_drawing == 78 || specific_drawing == 80 || specific_drawing == 82 || specific_drawing == 84 || specific_drawing == 86) {
                    my_pixels_height += -3;
                    x_pos_ribp -= -3;
                    y_pos_ribp -= -100;
                    increase_width_by = 3.1;
                }
                if (specific_drawing == 79 || specific_drawing == 81 || specific_drawing == 83 || specific_drawing == 85 || specific_drawing == 87) {
                    my_pixels_height += 100;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.0;
                }
                if (specific_drawing >= 88 && specific_drawing <= 92) {
                    my_pixels_height += 100;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 0;
                    increase_width_by = 1.0;
                }
                if (specific_drawing >= 93 && specific_drawing <= 98) {
                    my_pixels_height += 133;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 3;
                    increase_width_by = 0.8;
                }
                if (specific_drawing >= 99 && specific_drawing <= 104) {
                    my_pixels_height += 233;
                    x_pos_ribp -= 5;
                    y_pos_ribp -= 10;
                    increase_width_by = 0.5;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing >  0 && specific_drawing < 6) {
                        /* my_pixels_height to increase size and increase_width_by is for resizing
                         the width of the image base off of the height *BE CAREFUL!!!!! */
                        my_pixels_height += 81;
                        x_pos_ribp -= 33;
                        y_pos_ribp -= 25;
                        increase_width_by = 1.6;
                    }
                    if (specific_drawing >= 6 && specific_drawing <= 11) {
                        my_pixels_height += 121;
                        x_pos_ribp -= 14;
                        y_pos_ribp -= 60;
                        increase_width_by = 1.0;
                    }
                    if (specific_drawing >= 12 && specific_drawing <= 17) {
                        my_pixels_height += 175;
                        x_pos_ribp -= 17;
                        y_pos_ribp -= 35;
                        increase_width_by = 0.8;
                    }
                    if (specific_drawing >= 18 && specific_drawing <= 23) {
                        my_pixels_height += 133;
                        x_pos_ribp -= 18;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.13;
                    }
                    if (specific_drawing >= 24 && specific_drawing <= 29) {
                        my_pixels_height += 183;
                        x_pos_ribp -= 21;
                        y_pos_ribp -= 0;
                        increase_width_by = 0.83;
                    }
                    if (specific_drawing >= 30 && specific_drawing <= 35) {
                        my_pixels_height += 234;
                        x_pos_ribp -= 25;
                        y_pos_ribp -= 10;
                        increase_width_by = 0.70;
                    }
                    if (specific_drawing >= 36 && specific_drawing <= 41) {
                        my_pixels_height += 204;
                        x_pos_ribp -= 23;
                        y_pos_ribp -= 24;
                        increase_width_by = 0.73;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 47) {
                        my_pixels_height += 154;
                        x_pos_ribp -= 50;
                        y_pos_ribp -= 15;
                        increase_width_by = 1.2;
                    }
                    if (specific_drawing >= 48 && specific_drawing <= 53) {
                        my_pixels_height += 126;
                        x_pos_ribp -= 17;
                        y_pos_ribp -= 22;
                        increase_width_by = 1.00;
                    }
                    if (specific_drawing >= 54 && specific_drawing <= 60) {
                        my_pixels_height += 180;
                        x_pos_ribp -= 55;
                        y_pos_ribp -= 12;
                        increase_width_by = 1.10;
                    }
                }
            }
        }
        if (type_of_drawing == 11) {
            if (specific_drawing > 0) {
                increase_width_by = 4;
            }
        }
        /**careful not to confuse function parameters with variables, that's why I added
         * the _ribp
         */

        my_pixels_width = (my_pixels_height*increase_width_by);
        /**Because this is being drawn in the actual match, the size of these bibletars should be incredibly
         * smaller
         */

        // final instructions before last draw, shift bibletar parts over
        my_pixels_height = (my_pixels_height/3);
        my_pixels_width = (my_pixels_width/3);

        /** So I got the defaults down, which work in the most general cases, but it has now come to my 
         * attention that it doesn't work for everything, so I now have even more work to do, and have to
         * NOT resize, but adjust the x and y coordinates for some other stuff too. Man, this work is so
         * much! But it's worth it in the end.
         */
        // background
        if (type_of_drawing == 1) {
            // nothing, already in the right place
        }
        // face
        if (type_of_drawing == 2) {
            // default
            x_pos_ribp -= 58;
            y_pos_ribp -= 29.5;
        }
        // shirt
        if (type_of_drawing == 3) {
            // default
            x_pos_ribp -= 64;
            y_pos_ribp -= 133;

            if (he_is_a_boy == true) {
                if (specific_drawing >= 18 && specific_drawing <= 20) {
                    x_pos_ribp += 0;
                    y_pos_ribp += 4;
                }
                if (specific_drawing == 21 || specific_drawing >= 23 && specific_drawing <= 26) {
                    x_pos_ribp += 1.5;
                    y_pos_ribp += 0;
                }
                 if (specific_drawing == 22) {
                    x_pos_ribp += 2;
                    y_pos_ribp += 0;
                }
                if (specific_drawing >= 27 && specific_drawing <= 29) {
                    x_pos_ribp += 3;
                    y_pos_ribp += 0;
                }
                if (specific_drawing >= 38 && specific_drawing <= 57 || specific_drawing == 30) {
                     x_pos_ribp += 3.5;
                     y_pos_ribp -= -6;
                }
                if (specific_drawing >= 58 && specific_drawing <= 62) {
                     x_pos_ribp += 2.5;
                     y_pos_ribp += 3;
                }
                if (specific_drawing >= 69 && specific_drawing <= 74) {
                    x_pos_ribp += 6;
                    y_pos_ribp -= -6;
                }
                if (specific_drawing == 82) {
                    x_pos_ribp -= -3.5;
                    y_pos_ribp += 5;
                }
                if (specific_drawing == 85) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 35;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing == 2) {
                        x_pos_ribp -= -4;
                        y_pos_ribp -= -3;
                    }
                    if (specific_drawing == 27) {
                        x_pos_ribp += 5.5;
                        y_pos_ribp += 3;
                    }
                    if (specific_drawing == 28) {
                        x_pos_ribp += 0.7;
                        y_pos_ribp -= -3;
                    }
                }
            }
        }
        // glasses
        if (type_of_drawing == 4) {
            // default
            x_pos_ribp -= 71;
            y_pos_ribp -= 62;
            if (he_is_a_boy) {
                if (specific_drawing == 45 || specific_drawing == 46) {
                    x_pos_ribp -= 1;
                    y_pos_ribp += 3;
                }
                if (specific_drawing == 60 || specific_drawing == 61) {
                    x_pos_ribp += 11;
                    y_pos_ribp += 35.5;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing == 22) {
                        x_pos_ribp += 11;
                        y_pos_ribp += 35.5;
                    }
                }
            }
        }
        // hats
        if (type_of_drawing == 5) {
            // default
            x_pos_ribp -= 51;
            y_pos_ribp -= 20;

            if (he_is_a_boy == true) {
                if (specific_drawing >= 9 && specific_drawing <= 17) {
                    x_pos_ribp -= -3;
                    y_pos_ribp += 20;
                }
                if (specific_drawing >= 18 && specific_drawing <= 22) {
                    x_pos_ribp -= 22;
                    y_pos_ribp += 20;
                }
                if (specific_drawing == 23) {
                    x_pos_ribp -= -5;
                    y_pos_ribp += 87;
                }
                if (specific_drawing == 24) {
                    x_pos_ribp -= 21;
                    y_pos_ribp += 38;
                }
                if (specific_drawing >= 25 && specific_drawing <= 27 || specific_drawing == 31) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 44;
                }
                if (specific_drawing == 28) {
                    x_pos_ribp += 4;
                    y_pos_ribp += 64.5;
                }
                if (specific_drawing == 29) {
                    x_pos_ribp -= 3;
                    y_pos_ribp += 46;
                }
                if (specific_drawing == 30 || specific_drawing >= 32 && specific_drawing <= 39) {
                    x_pos_ribp -= -4;
                    y_pos_ribp += 17.5;
                }
                if (specific_drawing >= 40 && specific_drawing <= 42) {
                    x_pos_ribp -= -10;
                    y_pos_ribp += 28.5;
                }
                if (specific_drawing == 43 || specific_drawing >= 45 && specific_drawing <= 48) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 7.5;
                }
                if (specific_drawing == 44) {
                    x_pos_ribp -= 15;
                    y_pos_ribp += 23.5;
                }
                if (specific_drawing >= 49 && specific_drawing <= 53) {
                    x_pos_ribp -= 17;
                    y_pos_ribp += 9.5;
                }
                if (specific_drawing >= 54 && specific_drawing <= 57) {
                    x_pos_ribp -= 17;
                    y_pos_ribp += 43.5;
                }
                if (specific_drawing >= 58 && specific_drawing <= 65) {
                    x_pos_ribp -= 10;
                    y_pos_ribp += 12.5;
                }
                if (specific_drawing >= 66 && specific_drawing <= 67) {
                    x_pos_ribp -= 5;
                    y_pos_ribp += 41.5;
                }
                if (specific_drawing >= 68 && specific_drawing <= 71) {
                    x_pos_ribp -= 24;
                    y_pos_ribp -= 14.5;
                }
                if (specific_drawing >= 72 && specific_drawing <= 73) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 32.5;
                }
                if (specific_drawing == 74) {
                    x_pos_ribp -= -3;
                    y_pos_ribp += 36.5;
                }
                if (specific_drawing == 75) {
                    x_pos_ribp -= -6;
                    y_pos_ribp += 33.5;
                }
                if (specific_drawing >= 76 && specific_drawing <= 77) {
                    x_pos_ribp -= -10;
                    y_pos_ribp += 13.5;
                }
                if (specific_drawing == 78) {
                    x_pos_ribp -= 15;
                    y_pos_ribp += 7.5;
                }
                if (specific_drawing == 79) {
                    x_pos_ribp -= 33;
                    y_pos_ribp += 28.5;
                }
                if (specific_drawing >= 80 && specific_drawing <= 82) {
                    x_pos_ribp -= 22;
                    y_pos_ribp += 23.5;
                }
                if (specific_drawing >= 83 && specific_drawing <= 95) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 21.5;
                }
                if (specific_drawing >= 96 && specific_drawing <= 104) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 1;
                }
                if (specific_drawing >= 105 && specific_drawing <= 109) {
                    x_pos_ribp -= 26.5;
                    y_pos_ribp += 67;
                }
                if (specific_drawing >= 110 && specific_drawing <= 111) {
                    x_pos_ribp -= -2;
                    y_pos_ribp += 13;
                }
                if (specific_drawing == 112) {
                    x_pos_ribp -= 22;
                    y_pos_ribp += 20;
                }
                if (specific_drawing == 113) {
                    x_pos_ribp -= 19;
                    y_pos_ribp += 26;
                }
                if (specific_drawing >= 114 && specific_drawing <= 120) {
                    x_pos_ribp -= 1;
                    y_pos_ribp += 16;
                }
                if (specific_drawing >= 121 && specific_drawing <= 127) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 26;
                }
                if (specific_drawing >= 128 && specific_drawing <= 129) {
                    x_pos_ribp -= 6;
                    y_pos_ribp += 64;
                }
                if (specific_drawing == 130) {
                    x_pos_ribp -= 5;
                    y_pos_ribp += 10;
                }
                if (specific_drawing == 132) {
                    x_pos_ribp -= 17;
                    y_pos_ribp += 43;
                }
                if (specific_drawing >= 133 && specific_drawing <= 136) {
                    x_pos_ribp -= -2;
                    y_pos_ribp += 5;
                }
                if (specific_drawing >= 137 && specific_drawing <= 140) {
                    x_pos_ribp -= -2.5;
                    y_pos_ribp += 5;
                }
                if (specific_drawing >= 141 && specific_drawing <= 144) {
                    x_pos_ribp -= 33.5;
                    y_pos_ribp += -102;
                }
                if (specific_drawing >= 145 && specific_drawing <= 148) {
                    x_pos_ribp -= 9.5;
                    y_pos_ribp += -59.5;
                }
                if (specific_drawing >= 149 && specific_drawing <= 152) {
                    x_pos_ribp -= 11.5;
                    y_pos_ribp += -56;
                }
                if (specific_drawing >= 153 && specific_drawing <= 161) {
                    x_pos_ribp -= -1;
                    y_pos_ribp += 0;
                }
                if (specific_drawing >= 163 && specific_drawing <= 166) {
                    x_pos_ribp -= 2.5;
                    y_pos_ribp += 33;
                }
                if (specific_drawing >= 167 && specific_drawing <= 169) {
                    x_pos_ribp -= -19.8;
                    y_pos_ribp += 10;
                }
                if (specific_drawing >= 170 && specific_drawing <= 172) {
                    x_pos_ribp -= -11.8;
                    y_pos_ribp += 7;
                }
                if (specific_drawing == 173) {
                    x_pos_ribp -= 0;
                    y_pos_ribp += 3;
                }
                if (specific_drawing == 174) {
                    x_pos_ribp -= 10;
                    y_pos_ribp += 25;
                }
                if (specific_drawing == 175) {
                    x_pos_ribp -= 16;
                    y_pos_ribp += 18.5;
                }
                if (specific_drawing >= 176 && specific_drawing <= 177) {
                    x_pos_ribp -= 12.5;
                    y_pos_ribp += 58.5;
                }
                if (specific_drawing == 178) {
                    x_pos_ribp -= 13.5;
                    y_pos_ribp += 72.5;
                }
                if (specific_drawing >= 179 && specific_drawing <= 180) {
                    x_pos_ribp -= 17.5;
                    y_pos_ribp += 17.5;
                }
                if (specific_drawing >= 183 && specific_drawing <= 187) {
                    x_pos_ribp -= 45.5;
                    y_pos_ribp += 17.5;
                }
                if (specific_drawing >= 190 && specific_drawing <= 193) {
                    x_pos_ribp -= 20;
                    y_pos_ribp += 45;
                }
                if (specific_drawing >= 195 && specific_drawing <= 197) {
                    x_pos_ribp -= 21;
                    y_pos_ribp += 50;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing >= 2 && specific_drawing <= 3) {
                        x_pos_ribp -= 60;
                        y_pos_ribp -= 5;
                    }
                    if (specific_drawing == 4) {
                        x_pos_ribp -= 21;
                        y_pos_ribp += 48;
                    }
                    if (specific_drawing >= 8 && specific_drawing <= 9) {
                        x_pos_ribp -= 20;
                        y_pos_ribp += 17;
                    }
                    if (specific_drawing == 10) {
                        x_pos_ribp -= 24;
                        y_pos_ribp += 35;
                    }
                    if (specific_drawing >= 11 && specific_drawing <= 13) {
                        x_pos_ribp += 18;
                        y_pos_ribp += 15;
                    }
                    if (specific_drawing == 14) {
                        x_pos_ribp += 1;
                        y_pos_ribp += 15;
                    }
                    if (specific_drawing >= 15 && specific_drawing <= 16) {
                        x_pos_ribp -= 14.5;
                        y_pos_ribp += 8;
                    }
                    if (specific_drawing == 17) {
                        x_pos_ribp -= 14.5;
                        y_pos_ribp += 34;
                    }
                    if (specific_drawing == 18) {
                        x_pos_ribp -= 19;
                        y_pos_ribp += 66.5;
                    }
                    if (specific_drawing >= 19 && specific_drawing <= 20) {
                        x_pos_ribp -= 10;
                        y_pos_ribp += 20;
                    }
                    if (specific_drawing >= 21 && specific_drawing <= 22) {
                        x_pos_ribp += 3.5;
                        y_pos_ribp += 3.5;
                    }
                    if (specific_drawing == 23) {
                        x_pos_ribp += 12.5;
                        y_pos_ribp += 4.5;
                    }
                    if (specific_drawing == 24) {
                        x_pos_ribp += 11.5;
                        y_pos_ribp += 6.5;
                    }
                    if (specific_drawing >= 25 && specific_drawing <= 34) {
                        x_pos_ribp -= 17.5;
                        y_pos_ribp += 26;
                    }
                    if (specific_drawing == 35) {
                        x_pos_ribp -= 14;
                        y_pos_ribp += 16;
                    }
                    if (specific_drawing == 36) {
                        x_pos_ribp -= 21;
                        y_pos_ribp += 54.5;
                    }
                    if (specific_drawing == 37) {
                        x_pos_ribp -= 20;
                        y_pos_ribp += 14;
                    }
                    if (specific_drawing == 38) {
                        x_pos_ribp -= 15;
                        y_pos_ribp += -3;
                    }
                    if (specific_drawing >= 39 && specific_drawing <= 41) {
                        x_pos_ribp -= -71;
                        y_pos_ribp += 19;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 44) {
                        x_pos_ribp -= -55;
                        y_pos_ribp += 49;
                    }
                    if (specific_drawing == 45) {
                        x_pos_ribp -= 38;
                        y_pos_ribp += 37;
                    }
                    if (specific_drawing >= 46 && specific_drawing <= 48) {
                        x_pos_ribp -= -30;
                        y_pos_ribp += 33;
                    }
                    if (specific_drawing >= 49 && specific_drawing <= 51) {
                        x_pos_ribp -= -22.5;
                        y_pos_ribp += 25;
                    }
                }
            }
        }
        // eyes
        if (type_of_drawing == 6) {
            // default
            x_pos_ribp -= 91.5;
            y_pos_ribp -= 66;
        }
        // eyebrows
        if (type_of_drawing == 7) {
            // default
            x_pos_ribp -= 89;
            y_pos_ribp -= 58;
        }
        // noses
        if (type_of_drawing == 8) {
            // default
            x_pos_ribp -= 115;
            y_pos_ribp -= 79;
            if(specific_drawing == 4) {
                x_pos_ribp -= 0;
                y_pos_ribp -= 7;
            }
            if(specific_drawing == 6) {
                x_pos_ribp -= -3;
                y_pos_ribp -= 2;
            }
            if(specific_drawing == 8) {
                x_pos_ribp += 2;
                y_pos_ribp -= 0;
            }
            if(specific_drawing == 9) {
                x_pos_ribp -= 2;
                y_pos_ribp -= 8.5;
            }
            if(specific_drawing == 10) {
                x_pos_ribp -= 1.8;
                y_pos_ribp -= 0;
            }
            if(specific_drawing == 11 || specific_drawing == 12) {
                x_pos_ribp -= 0;
                y_pos_ribp -= 8;
            }
        }
        // mouths
        if (type_of_drawing == 9) {
            // default
            x_pos_ribp -= 106;
            y_pos_ribp -= 105;
        }
        // hair
        if (type_of_drawing == 10) {
            // default
            x_pos_ribp -= 78;
            y_pos_ribp -= 23;

            if (he_is_a_boy == true) {
                if (specific_drawing >= 10 && specific_drawing <= 14) {
                    x_pos_ribp -= -13.3;
                    y_pos_ribp -= 5.0;
                }
                if (specific_drawing >= 15 && specific_drawing <= 20) {
                    x_pos_ribp -= -9;
                    y_pos_ribp -= -5.5;
                }
                if (specific_drawing >= 21 && specific_drawing <= 28) {
                    x_pos_ribp -= -3;
                    y_pos_ribp -= 0;
                }
                if (specific_drawing >= 29 && specific_drawing <= 35) {
                    x_pos_ribp -= 0;
                    y_pos_ribp -= 0;
                }
                if (specific_drawing >= 36 && specific_drawing <= 42) {
                    x_pos_ribp -= -3;
                    y_pos_ribp -= -14;
                }
                if (specific_drawing >= 43 && specific_drawing <= 49) {
                    x_pos_ribp -= -9;
                    y_pos_ribp -= 6;
                }
                if (specific_drawing >= 50 && specific_drawing <= 56) {
                    x_pos_ribp -= -33;
                    y_pos_ribp -= -4;
                }
                if (specific_drawing == 57) {
                    x_pos_ribp -= -10.5;
                    y_pos_ribp -= -16;
                }
                if (specific_drawing >= 58 && specific_drawing <= 63) {
                    x_pos_ribp -= -8.5;
                    y_pos_ribp -= -16;
                }
                if (specific_drawing == 64) {
                    x_pos_ribp -= -17.5;
                    y_pos_ribp -= -5;
                }
                if (specific_drawing >= 65 && specific_drawing <= 70) {
                    x_pos_ribp -= -17.5;
                    y_pos_ribp -= -2.5;
                }
                if (specific_drawing == 71 || specific_drawing == 72 || specific_drawing == 74 || specific_drawing == 76) {
                    x_pos_ribp -= 9;
                    y_pos_ribp -= 77;
                }
                if (specific_drawing == 73 && specific_drawing == 75 || specific_drawing == 77) {
                    x_pos_ribp -= -6.0;
                    y_pos_ribp -= 0.5;
                }
                if (specific_drawing == 79 || specific_drawing == 81 || specific_drawing == 83 || specific_drawing == 85 || specific_drawing == 87) {
                    x_pos_ribp -= -3.0;
                    y_pos_ribp -= 0.5;
                }
                if (specific_drawing == 78 || specific_drawing == 80 || specific_drawing == 82 || specific_drawing == 84 || specific_drawing == 86) {
                    x_pos_ribp -= 1.0;
                    y_pos_ribp -= 66.5;
                }
                if (specific_drawing >= 88 && specific_drawing <= 92) {
                    x_pos_ribp -= -4.0;
                    y_pos_ribp -= -0.5;
                }
                if (specific_drawing >= 93 && specific_drawing <= 98) {
                    x_pos_ribp -= -4.0;
                    y_pos_ribp -= -3.5;
                }
                if (specific_drawing >= 99 && specific_drawing <= 104) {
                    x_pos_ribp -= -4.0;
                    y_pos_ribp -= -7.5;
                }
            } else {
                if (he_is_a_girl == true) {
                    if (specific_drawing >= 1 && specific_drawing <= 5) {
                        x_pos_ribp -= -22;
                        y_pos_ribp -= -17;
                    }
                    if (specific_drawing >= 6 && specific_drawing <= 11) {
                        x_pos_ribp -= -9.5;
                        y_pos_ribp -= -41;
                    }
                    if (specific_drawing >= 12 && specific_drawing <= 17) {
                        x_pos_ribp -= -11;
                        y_pos_ribp -= -23;
                    }
                    if (specific_drawing >= 18 && specific_drawing <= 23) {
                        x_pos_ribp -= -11;
                        y_pos_ribp -= -10;
                    }
                    if (specific_drawing >= 24 && specific_drawing <= 29) {
                        x_pos_ribp -= -14.5;
                        y_pos_ribp -= 0;
                    }
                    if (specific_drawing >= 30 && specific_drawing <= 35) {
                        x_pos_ribp -= -17;
                        y_pos_ribp -= -8;
                    }
                    if (specific_drawing >= 36 && specific_drawing <= 41) {
                        x_pos_ribp -= -15;
                        y_pos_ribp -= -16;
                    }
                    if (specific_drawing >= 42 && specific_drawing <= 47) {
                        x_pos_ribp -= -33.5;
                        y_pos_ribp -= -10;
                    }
                    if (specific_drawing >= 48 && specific_drawing <= 53) {
                        x_pos_ribp -= -12;
                        y_pos_ribp -= -14.5;
                    }
                    if (specific_drawing >= 54 && specific_drawing <= 60) {
                        x_pos_ribp -= -37;
                        y_pos_ribp -= -6.9;
                    }
                }
            }
        }
        if (type_of_drawing == 11) {
            // default
            x_pos_ribp -= 84.5;
            y_pos_ribp -= 80.5;
        }

        /* why did I add these constraints, well sometimes a player chooses images that don't exist, which is
        still possible do to some bad practices in client side scripting that I'm using, or sometimes
        when somebody switches from a boy bibletar to a girl bibletar, the file number for the image
        for the girl may not exist, so when the user is racing other players from around the world, the
        script will crash, because it is trying to draw an image that doesn't exist, in the console
        it will have an error like this:
        Uncaught InvalidStateError: Failed to execute 'drawImage' on 'CanvasRenderingContext2D': The HTMLImageElement provided is in the 'broken' state.

        and in order to safe guard against this, I will only draw the image if it has finished loading, if it exists,
        and this is not necessary but I could also add if it's naturalWidth is greater than 0
        */
       if (what_to_draw && what_to_draw.complete && what_to_draw.naturalWidth > 0) {
           ctx.drawImage(what_to_draw, x_pos_ribp, y_pos_ribp, my_pixels_width, my_pixels_height);
        } else {
            // prevents it from printing it out too much
            if (print_corrupted_image_alert < 1) {
                console.warn("ALERT!! This image is still loading, or it is broken (That means the image might NOT EXIST or the link is corrupted): ", what_to_draw.src);
                print_corrupted_image_alert += 1;
            }
        }
        /**Don't run the printMeOutSvgFileNumber function for to long, or else it will crash your computer
         */
        // printMeOutSvgFileNumber();
    }
    /** drawing / x_pos / y_pos / size / type, reference lines 29-38 or if that changes reference 
     * function called item_chosen specifcally for closet_section NOT shop_section
    */
   
   var shift_bibletar_x_over = -930;
   var shift_bibletar_y_over = 0;
   if (home_page == 4) {
    /** Because it is already being organized in show_results, I will use unchanged loop, instead
     * of drawing it based off of the organized loop, unchanged loop is consecutive numbers
     */
        shift_bibletar_y_over = -80 + (unchanged_loop * 110);
        shift_bibletar_x_over += results_shift_x;
        shift_bibletar_y_over += results_shift_y;
   } else if (home_page == 2) {
        // search mode
        shift_bibletar_x_over += 40;
        shift_bibletar_y_over = -80 + (index_loop * 110);
        shift_bibletar_y_over += 40;
   } else {
    // default - LIVE GAME
       shift_bibletar_y_over = -80 + (move_players_places_up_and_down[index_loop] * 110);
   }

   if (home_page == 1) {
    /** Because it is already being organized in friendsBoard(), I will use unchanged loop, instead
     * of drawing it based off of the organized loop, unchanged loop is consecutive numbers
     */
    shift_bibletar_y_over = -5 + (unchanged_loop * 130) + friends.scroll_y;
    shift_bibletar_x_over = -970;
    /* old code before we started organizing friends places based off of their points 
     shift_bibletar_y_over = -5 + (index_loop * 130) + friends.scroll_y;
    */
   } 
   
    resizeImageByPixels_and_draw(img_background_sources[index_loop], 980 + shift_bibletar_x_over, 100 + shift_bibletar_y_over, 300, 1);
    resizeImageByPixels_and_draw(img_face_sources[index_loop], 1067.5 + shift_bibletar_x_over, 145 + shift_bibletar_y_over, 175, 2);
    resizeImageByPixels_and_draw(img_freckles_sources[index_loop], 1106 + shift_bibletar_x_over, 223 + shift_bibletar_y_over, 30, 11);
    resizeImageByPixels_and_draw(img_shirt_sources[index_loop], 1077 + shift_bibletar_x_over, 300 + shift_bibletar_y_over, 100, 3);
    resizeImageByPixels_and_draw(img_eyes_sources[index_loop], 1115 + shift_bibletar_x_over, 200 + shift_bibletar_y_over, 20, 6);
    resizeImageByPixels_and_draw(img_eyebrows_sources[index_loop], 1114 + shift_bibletar_x_over, 187 + shift_bibletar_y_over, 12, 7);
    resizeImageByPixels_and_draw(img_mouths_sources[index_loop], 1139 + shift_bibletar_x_over, 260 + shift_bibletar_y_over, 17, 9);
    resizeImageByPixels_and_draw(img_noses_sources[index_loop], 1153 + shift_bibletar_x_over, 220 + shift_bibletar_y_over, 30, 8);
    resizeImageByPixels_and_draw(img_glasses_sources[index_loop], 1150 + shift_bibletar_x_over, 230 + shift_bibletar_y_over, 50, 4);
    resizeImageByPixels_and_draw(img_hair_sources[index_loop], 1097 + shift_bibletar_x_over, 135 + shift_bibletar_y_over, 44, 10);
    resizeImageByPixels_and_draw(img_hats_sources[index_loop], 1150 + shift_bibletar_x_over, 140 + shift_bibletar_y_over, 50, 5);



}

function draw_All_Players () {
    /** Draws all players, including your, robot players if there are any, and the people
     * you are versing
     */
    var y_bibletars_box_spacing = 110
    var y_baseline = 20;
    draw_game_grid();
    draw_points_as_bar_graph(y_bibletars_box_spacing, y_baseline + 7);
    
    results_shift_x = 0;
    results_shift_y = 0;

    function point_to_me(x, y, index_loop) {
        // save the current state of the canvas context
        ctx.save();
        // moves the origin (0,0) to the (x,y)
        ctx.translate(x, y);
        // rotates text -90 degrees
        ctx.rotate((-90 * Math.PI) / 180);

        /* because everything is rotates -90 degrees, the placement pusher goes in the x axis and it has to be multiplied by negative 1 */
        const point_y_pos_placement = (-1 * (move_players_places_up_and_down[index_loop] * y_bibletars_box_spacing));

        // back layer color
        ctx.fillStyle = 'rgba(255, 0, 0, 1)';
        ctx.fillRect(-23 + point_y_pos_placement, -25, 106, 40);

        var gradient = ctx.createLinearGradient(0, -23, 0, -23 + 36);
        if (i_am_a_boy == true) {
            gradient.addColorStop(0, 'rgb(0, 59, 127)');     // Start color (0%)
            gradient.addColorStop(1, 'rgba(0, 119, 255,1)');    // End color (100%)
        } else {
            if (i_am_a_girl == true) {
                gradient.addColorStop(0, 'rgb(188, 0, 157)');     // Start color (0%)
                gradient.addColorStop(1, 'rgba(255, 0, 212, 1)');    // End color (100%)
            }
        }

        // ctx.fillStyle = 'rgba(0, 119, 255, 1)';
        
        // front layer color
        ctx.fillStyle = gradient;
        ctx.fillRect(-21 + point_y_pos_placement, -23, 102, 36);

        ctx.font = "19px Arial";
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        const live_message = "This is ME";
        
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        var bolden_text = 6;
        for (let i = 0; i < bolden_text; i++) {
            // draws the rectangle centered on the new (0,0) origin
            ctx.fillText(live_message, -13 + point_y_pos_placement, 2);
            ctx.strokeText(live_message, -13 + point_y_pos_placement, 2);
        }
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // console.log((move_players_places_up_and_down[index_loop] * y_bibletars_box_spacing));
    }


    var amount_of_players_to_show;
    if (my_game.num_of_people_in_room <= 1) {
        // versing robots
        amount_of_players_to_show = 4;
    } else {
        // versing real humans
        amount_of_players_to_show = my_game.num_of_people_in_room;
    }

    function order_players_indexes_from_highest_points_to_lowest_points () {
        // first of all, make sure points in our organized array is up to date
        for (let i = 0; i < amount_of_players_to_show; i++) {
            /* since live_points_recreated is organized from most points to lowest points which is different
            from the way my_game.everyones_points is organized I need to find the user's spot that's the same 
            as in my_game.everyones_points and update it */
            live_points_recreated[i] = Math.round(my_game.everyones_points[live_places_organized[i]]);
        }
    
        // use swap sort to organize the data
        var temp_place = 0;
        var temp_p_recreated = 0;
        for (let i = 0; i < my_game.online; i++) {
            for (let j = i+1; j < my_game.online; j++) {
                if (live_points_recreated[i] < live_points_recreated[j]) {
                    // swap
                    temp_p_recreated = live_points_recreated[i];
                    live_points_recreated[i] = live_points_recreated[j];
                    live_points_recreated[j] = temp_p_recreated;
                    
                    temp_place = live_places_organized[i];
                    live_places_organized[i] = live_places_organized[j];
                    live_places_organized[j] = temp_place;
                }
            }
        }
    }
    order_players_indexes_from_highest_points_to_lowest_points();
    const move_up_and_down_speed = 0.075;
    for (let i = 0; i < amount_of_players_to_show; i++) {
        const diff = Math.abs(move_players_places_up_and_down[live_places_organized[i]] - i);
        if (diff <= move_up_and_down_speed) {
            /* helps prevent jittering when the difference is minisucle especially because JavaScript adds a lot of
             these weird extra decimals even you add something like 0.1 or 0.05, it floods the number with a bunch of
             useless extra decimals */
            move_players_places_up_and_down[live_places_organized[i]] = i;
        } else if (move_players_places_up_and_down[live_places_organized[i]] < i) {
            // move the player up - rounds numberr to 2 decimal places
            move_players_places_up_and_down[live_places_organized[i]] = (Math.round((move_players_places_up_and_down[live_places_organized[i]] + move_up_and_down_speed) * 100)/100);
        } else if (move_players_places_up_and_down[[live_places_organized[i]]] > i) {
            // move the player down - rounds numberr to 2 decimal places
            move_players_places_up_and_down[live_places_organized[i]] = (Math.round((move_players_places_up_and_down[live_places_organized[i]] - move_up_and_down_speed) * 100)/100);
        }
    }
    // console.log("Move players up and down: " + move_players_places_up_and_down);
    // console.log("Live places organized: " + live_places_organized);
    // console.log("Live points recreated: " +  live_points_recreated);

    for (let i = 0; i < amount_of_players_to_show; i++) {

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // ctx.fillStyle = 'rgb(0,0,0)';
        // ctx.fillRect(44, y_baseline - 3 + (i * y_bibletars_box_spacing), 302, 106);
        // back box
        var gradient = ctx.createLinearGradient(0, y_baseline - 2 + (i * y_bibletars_box_spacing), 0, y_baseline - 2 + (i * y_bibletars_box_spacing) + 104);
        if (my_game.questions_wrong[i] < max_questions_wrong_in_game) {
            gradient.addColorStop(0, 'rgba(223, 226, 228, 0.3)');     // Start color (0%)
            gradient.addColorStop(1, 'rgba(157, 147, 124, 0.3)');    // End color (100%)
            ctx.fillStyle = gradient;
        } else {
            ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
        }
        ctx.fillRect(45, y_baseline - 2 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing), 300, 104);
        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        
        
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        
        // set player's name & points
        var bolden_text = 6;
        for (let j = 0; j < bolden_text; j++) {
            ctx.font = "20px Arial";
            var players_name = my_name;
            players_name = my_game.everyones_names[i];
            ctx.fillStyle = 'rgb(255, 230, 0)';
            ctx.fillText(players_name, 173 + 5, y_baseline + 20 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing));
            ctx.font = "15px Arial";
            ctx.fillStyle = 'rgb(255, 255, 255)';
            ctx.fillText("Points: " + Math.round(my_game.everyones_points[i]), 173 + 3 + results_shift_x, y_baseline + 36 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing) + results_shift_y);
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

       function loadCountryData() {
            img_countries = new Image();
           var players_country_svg = "./images/country_" + my_game.countries[i] + ".svg";
           img_countries.src = players_country_svg;
           return img_countries;
        }
        if(img_countries_sources_game[i] == null) {
            img_countries_sources_game[i] = loadCountryData();
        }

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // draws countries
        ctx.drawImage(img_countries_sources_game[i], 175 + 5, y_baseline + 60 + 3 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing) + 5, 60, 30);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;


        // wrong display | black shadow add
        ctx.shadowColor = "white";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        var wrong_x_spacing = 25;
        
        var bolden_text = 10;
        for (let k = 0; k < bolden_text; k++) {
            for (let j = 0; j < my_game.questions_wrong[i]; j++) {
                ctx.drawImage(img_wrong, 175 + (j * wrong_x_spacing), y_baseline + 40 + 2 + (move_players_places_up_and_down[i] * y_bibletars_box_spacing), 17, 17);
            }
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        if (i == 0) {
            // I'm always the first one drawn
            point_to_me(30, 100, i);
        }
        


        /**Draw everyone's bibletars on top of the box displays */
        draw_players_bibletars(i, 0);
    }




}

function kick_me_out_of_the_game () {
    /** Once I get kicked out, I become a spectator in the game */
    kicked_out = true;
}

var add_you_got_nothing_wrong = true;
var audience_already_clapped = false;

function broadcast_game_is_over (time_alloted_for_each_game) {
    if (online < 1) {
        reset_spamming_online_to_false();
    }

    if(question_I_got_wrong.length == 0 && add_you_got_nothing_wrong == true) {
        questions_wrong_text.textContent += `Congrats! You got nothing wrong! Psalms 107:20 says, "He sent his word, and healed them, and delivered them from their destructions." `;
        // prevents it from adding it more than once
        add_you_got_nothing_wrong = false;
    }

    var game_time = (time_alloted_for_each_game - timer)

    /** I'll have the game is over pop up */
    
    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    

    const messages_end_game_processing_dots = ['.', '..', '...'];
    var end_game_message = "Time's Up, Game Over!!!";
    var end_game_message2 = "Give us a moment, scores are being finalized" + messages_end_game_processing_dots[Math.abs(timer) % messages_end_game_processing_dots.length];
    var egm_pos_y = 570;

    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        ctx.font = "90px Arial";
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fillText(end_game_message, 100, egm_pos_y);
    
        ctx.font = "40px Arial";
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fillText(end_game_message2, 100, egm_pos_y + 60);
    }
        
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    check_if_I_got_first_place();
    
    if (game_time < -5) {
        // must happen after makeA_Patch_Request_check_whether_to_clean_room function call has been done
        home_page = 4;
    }

    if (audience_already_clapped == false) {
        sound_race_finished_cheering.play();
        audience_already_clapped = true;
    }


}

var show_awards_alert = true;
function check_if_eligible_for_an_award () {
    if (show_awards_alert == true) {
        if (my_points >= my_history.amount_of_points_needed_to_recieve_an_award && my_history.received_award == false) {
            document.getElementById('awards-alert').style.display = "block";
            show_awards_alert = false;
        }
    }
}
function hide_awards_alert () {
    document.getElementById('awards-alert').style.display = "none";
}

const alertBox = document.getElementById('custom-alert')
const alertButton = document.getElementById('custom-alert-button');

window.alert = function(message) {
    const alertBox_Text = document.getElementById('alert-box-text');

    alertBox_Text.innerText = message;
    alertBox.style.display = 'flex';
    alertButton.style.fontSize = "12px";

};
alertButton.addEventListener("click", function() {
    alertBox.style.display = "none";
});


var show_accomplishment = true;
var bonus_money = 0;

// variables need global scope
var results_shift_x = 0;
var results_shift_y = 0;

// accessible in global scope
var global_scope_players_places_organized = [0, 1, 2, 3];

function show_results() {
    /**Shows who won and places, questions I got wrong, as well as gives me the option to play
     * again or go back to the main page in the play section of Bible.io
     */

    
    


    var players_places_organized = [];
    var all_p_points_recreated = [];

    function order_players_indexes_from_highest_points_to_lowest_points () {
        // first of all, add all the data
        for (let i = 0; i < my_game.online; i++) {
            players_places_organized.push(i);
            all_p_points_recreated.push(Math.round(my_game.everyones_points[i]));
        }
    
        // use swap sort to organize the data
        var temp_place = 0;
        var temp_p_recreated = 0;
        for (let i = 0; i < my_game.online; i++) {
            for (let j = i+1; j < my_game.online; j++) {
                if (all_p_points_recreated[i] < all_p_points_recreated[j]) {
                    // swap
                    temp_p_recreated = all_p_points_recreated[i];
                    all_p_points_recreated[i] = all_p_points_recreated[j];
                    all_p_points_recreated[j] = temp_p_recreated;
                    
                    temp_place = players_places_organized[i];
                    players_places_organized[i] = players_places_organized[j];
                    players_places_organized[j] = temp_place;
                }
            }
        }


        for (let i = 0; i < global_scope_players_places_organized.length; i++) {
            // accessible globally in our program
            global_scope_players_places_organized[i] = players_places_organized[i];
        }
    }


    order_players_indexes_from_highest_points_to_lowest_points();


    var y_bibletars_box_spacing = 110
    var y_baseline = 20;

    results_shift_x = 70;
    results_shift_y = 70;

    var amount_of_players_to_show;
    if (my_game.num_of_people_in_room <= 1) {
        // versing robots
        amount_of_players_to_show = 4;
    } else {
        // versing real humans
        amount_of_players_to_show = my_game.num_of_people_in_room;
    }
    for (let i = 0; i < amount_of_players_to_show; i++) {
        ctx.fillStyle = 'rgb(0,0,0)';
        ctx.fillRect(44 + results_shift_x, y_baseline - 3 + (i * y_bibletars_box_spacing) + results_shift_y, 302, 106);
        // back box
        var gradient = ctx.createLinearGradient(0, y_baseline - 2 + (i * y_bibletars_box_spacing) + results_shift_y, 0, y_baseline - 2 + (i * y_bibletars_box_spacing) + results_shift_y + 104);
        gradient.addColorStop(0, 'rgb(223, 226, 228)');     // Start color (0%)
        gradient.addColorStop(1, 'rgb(157, 147, 124)');    // End color (100%)
        ctx.fillStyle = gradient;
        ctx.fillRect(45 + results_shift_x, y_baseline - 2 + (i * y_bibletars_box_spacing) + results_shift_y, 300, 104);

        // bibletar box placeholder
        // ctx.fillStyle = 'rgb(66, 66, 66)';
        // ctx.fillRect(50 + results_shift_x, y_baseline + (i * y_bibletars_box_spacing) + results_shift_y, 100, 100);

        ctx.font = "20px Arial";
        ctx.fillStyle = 'rgb(8, 8, 8)';

        // set player's name
        var players_name = my_name;
        players_name = my_game.everyones_names[players_places_organized[i]];

        ctx.fillText(players_name, 173 + 5 + results_shift_x, y_baseline + 20 + (i * y_bibletars_box_spacing) + results_shift_y);
        ctx.font = "15px Arial";
        ctx.fillText("Points: " + Math.round(my_game.everyones_points[players_places_organized[i]]), 173 + 3 + results_shift_x, y_baseline + 36 + (i * y_bibletars_box_spacing) + results_shift_y);

       function loadCountryData() {
            img_countries = new Image();
           var players_country_svg = "./images/country_" + my_game.countries[players_places_organized[i]] + ".svg";
           img_countries.src = players_country_svg;
           return img_countries;
        }
        if(img_countries_sources_game[players_places_organized[i]] == null) {
            img_countries_sources_game[players_places_organized[i]] = loadCountryData();
        }

        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        ctx.drawImage(img_countries_sources_game[players_places_organized[i]], 175 + 5 + results_shift_x, y_baseline + 60 + 6 + (i * y_bibletars_box_spacing) + results_shift_y, 60, 30);

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // wrong display | black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        var wrong_x_spacing = 25;
        for (let j = 0; j < my_game.questions_wrong[players_places_organized[i]]; j++) {
            ctx.drawImage(img_wrong, 175 + (j * wrong_x_spacing) + results_shift_x, y_baseline + 40 + 2 + (i * y_bibletars_box_spacing) + results_shift_y, 17, 17);
        }
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        
        
        /**Draw everyone's bibletars on top of the box displays */
        draw_players_bibletars(players_places_organized[i], i);



        // write places left of bibletar displays
        var possible_places1 = ["1st", "2nd", "3rd", "4th"];
        // boxes rank black back layer
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(7, 87 + (i* y_bibletars_box_spacing), 106, 106);
        var gradient2 = ctx.createLinearGradient(0, 90 + (i*y_bibletars_box_spacing), 0,  100 + 90 + (i * y_bibletars_box_spacing));
        gradient2.addColorStop(0, 'rgb(255, 255, 255)');     // Start color (0%)
        gradient2.addColorStop(1, 'rgb(201, 201, 201)');    // End color (100%)
        ctx.fillStyle = gradient2;
        ctx.fillRect(10, 90 + (i * y_bibletars_box_spacing), 100, 100);



        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0.5;
        ctx.shadowOffsetY = 0.5;
        
        
        // text
        ctx.font = "50px Arial";
        const places_text_color = 'rgb(255, 196, 0)';
        ctx.fillStyle = places_text_color;
        ctx.strokeStyle = places_text_color;

        var bolden_text = 3;
        for (let j = 0; j < bolden_text; j++) {
            ctx.strokeText(possible_places1[i], 18, 155 + (i * y_bibletars_box_spacing));
            ctx.fillText(possible_places1[i], 18, 155 + (i * y_bibletars_box_spacing));
        }

        // Top box heading display for results
        ctx.fillStyle = 'rgba(0, 82, 154, 0.9)';
        ctx.fillRect(10, 10, 900, 60);

        // white back overlay
        // ctx.fillStyle = 'rgb(255, 255, 255)';
        // ctx.fillRect(380, 15, 500, 50);

        ctx.font = "50px Arial";
        ctx.fillStyle = 'rgb(255, 225, 0)';
        ctx.fillText("Game Results: ", 30, 55);

        
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;



        
    }
    
    
    // black shadow add
    ctx.shadowColor = 'rgba(0, 0, 0, 1)';
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 0.5;
    ctx.shadowOffsetY = 0.5;
    
    ctx.font = "40px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        ctx.fillText("Level: " + level, 400, 52);
        ctx.fillText("|  Highscore: " + my_highscores[level - 1], 550, 52);
        
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var my_rank_in_game;
    for (let i = 0; i < global_scope_players_places_organized.length; i++) {
        if (global_scope_players_places_organized[i] == 0) {
            my_rank_in_game = i;
            break;
        }
    }
    var possible_places2 = ["1st", "2nd", "3rd", "4th"];

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.beginPath();
    ctx.roundRect(8, 532, 244, 44, 24);
    ctx.fill();
    ctx.fillStyle = 'rgba(97, 97, 97, 0.5)';
    ctx.beginPath();
    ctx.roundRect(10, 534, 240, 40, 20);
    ctx.fill();

    // tells onlookers my rank and score
    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText("Rank: " + possible_places2[my_rank_in_game] + " & Score: " + my_game.everyones_points[0], 24, 560);



    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.beginPath();
    ctx.roundRect(998, 593, 304, 54, 20);
    ctx.fill();
    if (online < 1) {
        ctx.fillStyle = 'rgba(172, 0, 0, 0.7)';
    } else {
        ctx.fillStyle = 'rgba(35, 161, 0, 0.7)';
    }
    ctx.beginPath();
    ctx.roundRect(1000, 595, 300, 50, 20);
    ctx.fill();


    // black shadow add
    ctx.shadowColor = 'rgba(0, 0, 0, 1)';
    ctx.shadowBlur = 2.5;
    ctx.shadowOffsetX = 0.5;
    ctx.shadowOffsetY = 0.5;

    ctx.font = "30px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    var bolden_text = 2;
    for (let i = 0; i < bolden_text; i++) {
        if (online < 1) {
            ctx.fillText("OFFLINE", 1012, 630);
        } else {
            ctx.fillText("Online: " + online, 1012, 630);
        }
    }

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // the date display next to save & continue is too long so I am going too split it into 3 parts
    const date_in_3 = global_date_display.split(",").map(item => item.trim());
    const date_in_3_y_spacing = 30;
    ctx.font = "22px Arial";
    ctx.fillStyle = 'rgb(0, 0, 0)';
    for (let i = 0; i < date_in_3.length; i++) {
        ctx.fillText(date_in_3[i], 40, 603 + (i * date_in_3_y_spacing));
    }
    
    
    // bottom horizontal border for show results
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillRect(0, 686, canvas.width, 4);
    var gradient3 = ctx.createLinearGradient(0, 690, 0, canvas.height);
    gradient3.addColorStop(0, 'rgba(255, 255, 255, 0.3)');     // Start color (0%)
    gradient3.addColorStop(1, 'rgba(113, 220, 255, 0.3)');    // End color (100%)
    ctx.fillStyle = gradient3;
    ctx.fillRect(0, 690, canvas.width, canvas.height);

    /** Accomplishment display */
    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(0,0,0)';

    if (i_got_first_place == true && show_accomplishment == true) {
        alert("You got 1st place and earned $" + bonus_money + " dollars");
        show_accomplishment = false;
        // ctx.fillText("Congrats, you got 1st place and you earned a bonus of $ " + bonus_money + " dollars", 212, 602);
    }

    const date = new Date();
    const year = date.getFullYear();

    var corporation_text_y_pos = 670;
    if ((canvas.height - 20) < 705) {
        // nothing
    } else {
        corporation_text_y_pos = (canvas.height - 20);
    }

    ctx.font = "15px Arial";
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText(year + " Bibleio | Bible.io Corporation", 1050, corporation_text_y_pos);
}


function check_if_answer_is_correct(my_answer_html) {
    if (my_answer_html == correct_answer) {
        this_game_points += 1;
    } else {
        /**Push questions into array, I don't think I need to JSON.stringify it because
         * it is already text and should be a string. But once home_page = 4, which means the game is
         * over I'll be able to display the questions the player got wrong and they
         * can go figure the answers themselves, this forces users to go study the Bible
         * instead of me just giving the answers straight up to them
        */
       question_I_got_wrong.push(question.textContent);
       questions_wrong_text.textContent += (question_I_got_wrong.length + ". " + question.innerText);
       // double spaced between each questions that is wrong
       questions_wrong_text.textContent += "  \n\n";
       my_game.questions_wrong[0] += 1;
       if (my_game.questions_wrong[0] >= max_questions_wrong_in_game) {
           kick_me_out_of_the_game();

           // play incorrect sound
            sound_game_over.play();

        } else {
            /* pause sound and reset it to the start (sometimes a previous one is still in session),
            so I have to pause it in order for sound.play to play it again */
            sound.pause();
            sound.currentTime = 0;
            // play incorrect sound
            sound.play();
        }

    }
}


function questions_background() {
    var gradient = ctx.createLinearGradient(0, height_of_grid_background, 0, canvas.height);
    if (kicked_out == true && game_finished == false) {
        // gradient.addColorStop(0, 'rgba(255, 5, 5, 0.99)');     // Start color (0%)
        // gradient.addColorStop(1, 'rgba(151, 4, 4, 0.99)');    // End color (100%)
    }  else {
        // gradient.addColorStop(0, 'rgba(5, 193, 255, 0.5)');     // Start color (0%)
        // gradient.addColorStop(1, 'rgba(4, 90, 151, 0.5)');    // End color (100%)
    }
    // slightly transparent
    gradient.addColorStop(0, 'rgba(5, 193, 255, 0.3)');     // Start color (0%)
    gradient.addColorStop(1, 'rgba(4, 90, 151, 0.3)');    // End color (100%)
    ctx.fillStyle = gradient;
    // ctx.fillStyle = 'rgb(72, 99, 108)';
    ctx.fillRect(0, height_of_grid_background, canvas.width, canvas.height)
}

function tell_players_to_get_ready () {
    const date = new Date();
    const second = date.getSeconds();
    const loading_dots = [".", "..", "..."];
    const race_starting_message = ("The race is starting" + loading_dots[second % loading_dots.length]);
    const get_ready_message = [race_starting_message, race_starting_message, race_starting_message, "On your marks", "Get set", "GO!!"];
    const get_ready_message_x = 100;
    const get_ready_message_y = 600;
    const get_ready_message_color = 'rgb(255, 255, 255)';

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    /* timer starts as -6 at the start so I add 6 here to it here, the reason why I am doing -4 instead of
    just -3 anymore, is because I have noticed that there is a bit of inconsistencies with -3 due to milisecond
    differences, it might not seem to matter but paired down with the countdown sounds it does matter, so I've 
    added an extra few seconds just to make sure that it's proper and the sounds are elapsed exactly 1 second apart
    for the countdown sounds and also just to give the players a bit more extra time before the race starts */
    const adjust_apparent_timer_time = (timer + get_ready_message.length);

    ctx.font = "130px Arial"
    ctx.strokeStyle = get_ready_message_color;
    ctx.strokeText(get_ready_message[adjust_apparent_timer_time], get_ready_message_x, get_ready_message_y);
    ctx.fillStyle = get_ready_message_color;
    ctx.fillText(get_ready_message[adjust_apparent_timer_time], get_ready_message_x, get_ready_message_y);

    const adjust_apparent_timer_for_sounds = (timer + 3);

    function stop_searching_mode_sound () {
        /* sometimes the searching mode sound plays the first second into the game, so I stop it before
        I play the first sound for on your marks, which is kind of obsolete now */
        sound_search_mode.pause();
        sound_search_mode.currentTime = 0;
    }
    if (adjust_apparent_timer_for_sounds == 0) {
        stop_searching_mode_sound();

        sound_on_your_marks.play();
    }
    if (adjust_apparent_timer_for_sounds == 1) {
        sound_get_set.play();
    }
    if (adjust_apparent_timer_for_sounds == 2) {
        sound_go.play();
    }
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

}

function spectatorMode() {
    question.innerText = ``;
    answer1.innerText = ``;
    answer2.innerText = ``;
    answer3.innerText = ``;
    answer4.innerText = ``;

    const kicked_out_messages = [`${max_questions_wrong_in_game} questions WRONG.`, `${max_questions_wrong_in_game} questions WRONG..`, `${max_questions_wrong_in_game} questions WRONG...`, 'Spectating Race.', 'Spectating Race..', 'Spectating Race...']
    var kicked_out_message_1 = kicked_out_messages[(Math.abs(timer)) % kicked_out_messages.length];
    // var kicked_out_message_2 = "You have been kicked out of the RACE, you are now a SPECTATOR";
    const kicked_out_message_x = 100;
    const kicked_out_message_y = 580;
    const kicked_out_message_color = 'rgb(255, 0, 0)';

    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    ctx.font = "110px Arial"
    ctx.strokeStyle = kicked_out_message_color;
    ctx.strokeText(kicked_out_message_1, kicked_out_message_x, kicked_out_message_y);
    ctx.fillStyle = kicked_out_message_color;
    ctx.fillText(kicked_out_message_1, kicked_out_message_x, kicked_out_message_y);
    ctx.strokeStyle = kicked_out_message_color;
    // ctx.strokeText(kicked_out_message_2, kicked_out_message_x, kicked_out_message_y + 50);
    // ctx.fillText(kicked_out_message_2, kicked_out_message_x, kicked_out_message_y + 50);
    
    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
}

function questions_Display() {


    // black shadow add
    ctx.shadowColor = "black";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    ctx.font = "20px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.fillText("Your Points: " + this_game_points, 1273, 663);

    ctx.font = "18px Arial";
    ctx.fillStyle = 'rgb(255, 255, 255)';
    var click_or_type_message_y_pos = 690;
    ctx.fillText("Click or Enter via keyboard", 1220, click_or_type_message_y_pos);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    function write_text_vertically(x, y) {
        // save the current state of the canvas context
        ctx.save();
        // moves the origin (0,0) to the (x,y)
        ctx.translate(x, y);
        // rotates text -90 degrees
        ctx.rotate((-90 * Math.PI) / 180);
        ctx.font = "16px Arial";
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        const live_message = "Fullscreen mode recommended";
        
        // black shadow add
        ctx.shadowColor = "white";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        var bolden_text = 6;
        for (let i = 0; i < bolden_text; i++) {
            // draws the rectangle centered on the new (0,0) origin
            ctx.fillText(live_message, 0, 0);
            ctx.strokeText(live_message, 0, 0);
        }
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }
    write_text_vertically(1523, 700);
    



    // Default, DON'T TOUCH!!!
    answer1.innerText = `Answer 1: `;
    answer2.innerText = `Answer 2: `;
    answer3.innerText = `Answer 3: `;
    answer4.innerText = `Answer 4: `;

    // Questions
    if (level == 1) {
        level_1_Questions();
    } else if (level == 2) {
        level_2_Questions();
    } else if (level == 3) {
        level_3_Questions();
    } else if (level == 4) {
        level_4_Questions();
    }

}

function choose_Random_Question () {
    /** Choose a random question from our database */

    // Return a random integer between 1 and 10 (both included): Math.floor(Math.random() * 10) + 1;

    const amount_of_question_in_level_1 = 111;
    const amount_of_question_in_level_2 = 250;
    const amount_of_question_in_level_3 = 96;
    const amount_of_question_in_level_4 = 71;


    if (level == 1) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_1) + 1;
    } else if (level == 2) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_2) + 1;
    } else if (level == 3) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_3) + 1;
    } else if (level == 4) {
        randomQuestion = Math.floor(Math.random() * amount_of_question_in_level_4) + 1;
    }
}

function level_1_Questions () {
    /**Composed of basic bible questions */
    if (randomQuestion == 1) {
        question.innerText = `What was the name of Jesus' mother? `;
        answer1.innerText += `Mary `;
        answer2.innerText += `Ruth `;
        answer3.innerText += `Delilah `;
        answer4.innerText += `Jezebel `;
        correct_answer = 1;
    }
    if (randomQuestion == 2) {
        question.innerText = `Who was the first man on Earth? `;
        answer1.innerText += `Jesus `;
        answer2.innerText += `Methuselah `;
        answer3.innerText += `Enoch `;
        answer4.innerText += `Adam `;
        correct_answer = 4;
    }
    if (randomQuestion == 3) {
        question.innerText = `Who was the first woman on Earth? `;
        answer1.innerText += `Isabelle `;
        answer2.innerText += `Naomi `;
        answer3.innerText += `Eve `;
        answer4.innerText += `Deborah `;
        correct_answer = 3;
    }
    if (randomQuestion == 4) {
        question.innerText = `Who betrayed Jesus? `;
        answer1.innerText += `Peter `;
        answer2.innerText += `Judas `;
        answer3.innerText += `John `;
        answer4.innerText += `The Pharisees `;
        correct_answer = 2;
    }
    if (randomQuestion == 5) {
        question.innerText = `How many years old was Moses when he died? `;
        answer1.innerText += `100 `;
        answer2.innerText += `110 `;
        answer3.innerText += `120 `;
        answer4.innerText += `130 `;
        correct_answer = 3;
    }
    if (randomQuestion == 6) {
        question.innerText = `How many days did it take God to create the heavens and the earth? `;
        answer1.innerText += `5 days `;
        answer2.innerText += `6 days `;
        answer3.innerText += `7 days `;
        answer4.innerText += `8 days `;
        correct_answer = 2;
    }
    if (randomQuestion == 7) {
        question.innerText = `How many disciples did Jesus have? `;
        answer1.innerText += `12  `;
        answer2.innerText += `20  `;
        answer3.innerText += `100 `;
        answer4.innerText += `144 `;
        correct_answer = 1;
    }
    if (randomQuestion == 8) {
        question.innerText = `What was the name of Elisha's master? `;
        answer1.innerText += `Ahab  `;
        answer2.innerText += `Balaam  `;
        answer3.innerText += `Elijah `;
        answer4.innerText += `Gehazi `;
        correct_answer = 3;
    }
    if (randomQuestion == 9) {
        question.innerText = `What was the name of Abraham's father? `;
        answer1.innerText += `Yonatan  `;
        answer2.innerText += `Terah  `;
        answer3.innerText += `Isaac `;
        answer4.innerText += `Melchizedek `;
        correct_answer = 2;
    }
    if (randomQuestion == 10) {
        question.innerText = `What was the name of Abraham's son? `;
        answer1.innerText += `Isaac  `;
        answer2.innerText += `Jacob  `;
        answer3.innerText += `Joseph `;
        answer4.innerText += `Samson `;
        correct_answer = 1;
    }
    if (randomQuestion == 11) {
        question.innerText = `When Cain and Abel came to make sacrifices to God, whose sacrifice did God accept? `;
        answer1.innerText += `Cain  `;
        answer2.innerText += `Abel  `;
        answer3.innerText += `Both of them `;
        answer4.innerText += `None of them `;
        correct_answer = 2;
    }
    if (randomQuestion == 12) {
        question.innerText = `On which day did Jesus rise from the dead? `;
        answer1.innerText += `The first day  `;
        answer2.innerText += `The second day  `;
        answer3.innerText += `The third day `;
        answer4.innerText += `He never rose from the dead `;
        correct_answer = 3;
    }
    if (randomQuestion == 13) {
        question.innerText = `At what age did prophet Elijah die? `;
        answer1.innerText += `70 years old  `;
        answer2.innerText += `96 years old  `;
        answer3.innerText += `101 years old `;
        answer4.innerText += `He never died `;
        correct_answer = 4;
    }
    if (randomQuestion == 14) {
        question.innerText = `What's the last book in the Bible? `;
        answer1.innerText += `Revelation  `;
        answer2.innerText += `Jude `;
        answer3.innerText += `3rd John `;
        answer4.innerText += `2 Peter `;
        correct_answer = 1;
    }
    if (randomQuestion == 15) {
        question.innerText = `Who was the first person to see Jesus after his resurrection? `;
        answer1.innerText += `James  `;
        answer2.innerText += `Peter `;
        answer3.innerText += `John `;
        answer4.innerText += `Mary `;
        correct_answer = 4;
    }
    if (randomQuestion == 16) {
        question.innerText = `How many women in the Bible are named Mary? `;
        answer1.innerText += `Only 1  `;
        answer2.innerText += `2 women `;
        answer3.innerText += `3 women `;
        answer4.innerText += `at least 4 women `;
        correct_answer = 4;
    }
    if (randomQuestion == 17) {
        question.innerText = `Why did Jesus Christ die on the cross? `;
        answer1.innerText += `To save us from sin  `;
        answer2.innerText += `To help us get rich `;
        answer3.innerText += `To save the Israelites from the Romans `;
        answer4.innerText += `Because he was a criminal `;
        correct_answer = 1;
    }
    if (randomQuestion == 18) {
        question.innerText = `How many children did Isaac have? `;
        answer1.innerText += `one child `;
        answer2.innerText += `two children `;
        answer3.innerText += `three children `;
        answer4.innerText += `four children `;
        correct_answer = 2;
    }
    if (randomQuestion == 19) {
        question.innerText = `In the garden of Eden, who was the first person to eat the forbidden fruit? `;
        answer1.innerText += `Adam `;
        answer2.innerText += `Eve `;
        answer3.innerText += `The Serpent `;
        answer4.innerText += `Cain `;
        correct_answer = 2;
    }
    if (randomQuestion == 20) {
        question.innerText = `Who was the first King of Israel? `;
        answer1.innerText += `Saul `;
        answer2.innerText += `David `;
        answer3.innerText += `Solomon `;
        answer4.innerText += `Rehoboam `;
        correct_answer = 1;
    }
    if (randomQuestion == 21) {
        question.innerText = `Who betrayed Samson? `;
        answer1.innerText += `Manoah `;
        answer2.innerText += `His mother `;
        answer3.innerText += `Delilah `;
        answer4.innerText += `The woman of Timnath `;
        correct_answer = 3;
    }
    if (randomQuestion == 22) {
        question.innerText = `Who is arguably the strongest man in the Bible? `;
        answer1.innerText += `Goliath `;
        answer2.innerText += `Samson `;
        answer3.innerText += `Benaiah `;
        answer4.innerText += `Shammah `;
        correct_answer = 2;
    }
    if (randomQuestion == 23) {
        question.innerText = `How old was Jesus when he started his ministry? `;
        answer1.innerText += `12 years old `;
        answer2.innerText += `29 years old `;
        answer3.innerText += `30 years old `;
        answer4.innerText += `33 years old `;
        correct_answer = 3;
    }
    if (randomQuestion == 24) {
        question.innerText = `Who said this: "I am the voice of one crying in the wilderness. Prepare ye the way of the Lord, make his paths straight `;
        answer1.innerText += `John the Baptist" `;
        answer2.innerText += `Jeremiah `;
        answer3.innerText += `Elisha `;
        answer4.innerText += `Nathan `;
        correct_answer = 1;
    }
    if (randomQuestion == 25) {
        question.innerText = `After Saul encountered Jesus, what was his named changed to? `;
        answer1.innerText += `His name was not changed" `;
        answer2.innerText += `Paul `;
        answer3.innerText += `John `;
        answer4.innerText += `Timothy `;
        correct_answer = 2;
    }
    if (randomQuestion == 26) {
        question.innerText = `What is the mark of the Beast? `;
        answer1.innerText += `It is UNKNOWN" `;
        answer2.innerText += `777 `;
        answer3.innerText += `312 `;
        answer4.innerText += `666 `;
        correct_answer = 4;
    }
    if (randomQuestion == 27) {
        question.innerText = `Who was Nicodemus? `;
        answer1.innerText += `A teacher of the law `;
        answer2.innerText += `A lunatic `;
        answer3.innerText += `A blind man `;
        answer4.innerText += `One of Jesus' 12 disciples `;
        correct_answer = 1;
    }
    if (randomQuestion == 28) {
        question.innerText = `How many days was Jonah in the belly of the big fish for? `;
        answer1.innerText += `1 days `;
        answer2.innerText += `2 days `;
        answer3.innerText += `3 days `;
        answer4.innerText += `He was never in the belly of a fish `;
        correct_answer = 3;
    }
    if (randomQuestion == 29) {
        question.innerText = `Out of these 4 men, who was not a disciple of Jesus Christ? `;
        answer1.innerText += `Didymus `;
        answer2.innerText += `Thaddeus `;
        answer3.innerText += `Bartholomew `;
        answer4.innerText += `Stephen `;
        correct_answer = 4;
    }
     if (randomQuestion == 30) {
        question.innerText = `Who was Moses' successor?  `;
        answer1.innerText += `Joshua `;
        answer2.innerText += `Caleb `;
        answer3.innerText += `Eleazar `;
        answer4.innerText += `Aaron `;
        correct_answer = 1;
    }
    if (randomQuestion == 31) {
        question.innerText = `What was the name of King Ahab's wife?  `;
        answer1.innerText += `Berenice `;
        answer2.innerText += `Athaliah `;
        answer3.innerText += `Jezebel `;
        answer4.innerText += `Huldah `;
        correct_answer = 3;
    }
    if (randomQuestion == 32) {
        question.innerText = `What was the name of King David's father?  `;
        answer1.innerText += `Barzillai `;
        answer2.innerText += `Bezalel `;
        answer3.innerText += `Obed `;
        answer4.innerText += `Jesse `;
        correct_answer = 4;
    }
    if (randomQuestion == 33) {
        question.innerText = `What was name of King David's oldest brother?  `;
        answer1.innerText += `Shammah `;
        answer2.innerText += `Eliab `;
        answer3.innerText += `Abinadab `;
        answer4.innerText += `Shimeah `;
        correct_answer = 2;
    }
    if (randomQuestion == 34) {
        question.innerText = `Which man built the ark?  `;
        answer1.innerText += `Noah `;
        answer2.innerText += `Jonah `;
        answer3.innerText += `Cainan `;
        answer4.innerText += `Enoch `;
        correct_answer = 1;
    }
    if (randomQuestion == 35) {
        question.innerText = `Which man saved Israel from the hand of the Midianites?  `;
        answer1.innerText += `Samson `;
        answer2.innerText += `Gideon `;
        answer3.innerText += `Othniel `;
        answer4.innerText += `Joshua `;
        correct_answer = 2;
    }
    if (randomQuestion == 36) {
        question.innerText = `Who fought the battle of Jericho?  `;
        answer1.innerText += `Barak `;
        answer2.innerText += `Samson `;
        answer3.innerText += `Joshua `;
        answer4.innerText += `Gideon `;
        correct_answer = 3;
    }
    if (randomQuestion == 37) {
        question.innerText = `When is Jesus Christ coming back?   `;
        answer1.innerText += `in the year 2050 `;
        answer2.innerText += `in the year 2072 `;
        answer3.innerText += `in the year 2100 `;
        answer4.innerText += `Nobody knows `;
        correct_answer = 4;
    }
    if (randomQuestion == 38) {
        question.innerText = `How many animals died in Noah's flood?  `;
        answer1.innerText += `No animals died `;
        answer2.innerText += `Some of the animals died`;
        answer3.innerText += `Most of the animals died  `;
        answer4.innerText += `All of the animals died `;
        correct_answer = 3;
    } 
    if (randomQuestion == 39) {
        question.innerText = `What's the last word in the Bible?  `;
        answer1.innerText += `Yeshua `;
        answer2.innerText += `Amen `;
        answer3.innerText += `Come!  `;
        answer4.innerText += `Omega `;
        correct_answer = 2;
    }  
    if (randomQuestion == 40) {
        question.innerText = `What do we call the angels who rebelled against God?  `;
        answer1.innerText += `Demons `;
        answer2.innerText += `Nephilim `;
        answer3.innerText += `Goblins!  `;
        answer4.innerText += `Ghosts `;
        correct_answer = 1;
    }  
    if (randomQuestion == 41) {
        question.innerText = `God put his rainbow up in the sky, but what does it mean?  `;
        answer1.innerText += `to remind us that the leprechaun's gold will be there `;
        answer2.innerText += `his promise to never destroy the Earth again with a flood `;
        answer3.innerText += `a time to celebrate the creation of the world!  `;
        answer4.innerText += `a time for immense resting and peace `;
        correct_answer = 2;
    }  
    if (randomQuestion == 42) {
        question.innerText = `During Abraham's life, when there was a famine in the land, to which country did he go down to?  `;
        answer1.innerText += `Moab `;
        answer2.innerText += `Egypt `;
        answer3.innerText += `Ur of the Chaldeans  `;
        answer4.innerText += `Israel `;
        correct_answer = 2;
    }  
    if (randomQuestion == 43) {
        question.innerText = `What did Ahraham fear would happen to him if he went down to Egypt?  `;
        answer1.innerText += `the Egyptians would kill him `;
        answer2.innerText += `the famine would be there too `;
        answer3.innerText += `he would lose his first born son  `;
        answer4.innerText += `he wouldn't be able to make good investments `;
        correct_answer = 1;
    }  
    if (randomQuestion == 44) {
        question.innerText = `During Abraham's lifetime, why did God plague Pharoah's house?  `;
        answer1.innerText += `Pharoah has disregarded Jehovah's laws `;
        answer2.innerText += `Pharoah refused to let the Israelites go `;
        answer3.innerText += `because Pharoah took Abraham's wife  `;
        answer4.innerText += `Pharoah pronounced a curse upon Abraham `;
        correct_answer = 3;
    }
    if (randomQuestion == 45) {
        question.innerText = `Abraham was rich in...   `;
        answer1.innerText += `cattle, olives, and vineyards `;
        answer2.innerText += `sheep, camels, and bronze `;
        answer3.innerText += `wool, silk, and linen  `;
        answer4.innerText += `cattle, silver, and gold `;
        correct_answer = 4;
    }
    if (randomQuestion == 46) {
        question.innerText = `How many plagues did God plague Egypt with?   `;
        answer1.innerText += `three `;
        answer2.innerText += `six `;
        answer3.innerText += `ten  `;
        answer4.innerText += `thirteen `;
        correct_answer = 3;
    }
    if (randomQuestion == 47) {
        question.innerText = `What did God make man out of?   `;
        answer1.innerText += `dust `;
        answer2.innerText += `meat `;
        answer3.innerText += `heavenly material  `;
        answer4.innerText += `water `;
        correct_answer = 1;
    }  
    if (randomQuestion == 48) {
        question.innerText = `Which woman followed Barak to war?   `;
        answer1.innerText += `Yael `;
        answer2.innerText += `Hadassah `;
        answer3.innerText += `Deborah  `;
        answer4.innerText += `No woman went to war with Barak `;
        correct_answer = 3;
    }
    if (randomQuestion == 49) {
        question.innerText = `Which animal did the Bible say was the slyest?   `;
        answer1.innerText += `The fox `;
        answer2.innerText += `The baboon `;
        answer3.innerText += `The serpent  `;
        answer4.innerText += `The weasel `;
        correct_answer = 3;
    }
    if (randomQuestion == 50) {
        question.innerText = `What punishment did God give the serpent for deceiving Adam and Eve?   `;
        answer1.innerText += `It lost it's ability to talk `;
        answer2.innerText += `Crawling on it's belly and eating dust `;
        answer3.innerText += `Loss of hearing  `;
        answer4.innerText += `Blindness `;
        correct_answer = 2;
    }
    if (randomQuestion == 51) {
        question.innerText = `What punishment did God give Eve for eating of the forbidden fruit?   `;
        answer1.innerText += `Pain in child birth `;
        answer2.innerText += `tilling the ground `;
        answer3.innerText += `eating potatoes  `;
        answer4.innerText += `hard labor in the garden `;
        correct_answer = 1;
    }
    if (randomQuestion == 52) {
        question.innerText = `What punishment did God give Adam for eating of the forbidden fruit?   `;
        answer1.innerText += `Pain in child birth `;
        answer2.innerText += `tilling the ground `;
        answer3.innerText += `eating potatoes  `;
        answer4.innerText += `hard labor in the garden `;
        correct_answer = 2;
    }
    if (randomQuestion == 53) {
        question.innerText = `Who did Adam blame when God confronted him after eating the forbidden fruit?   `;
        answer1.innerText += `himself `;
        answer2.innerText += `Eve `;
        answer3.innerText += `the serpent  `;
        answer4.innerText += `God `;
        correct_answer = 2;
    }
    if (randomQuestion == 54) {
        question.innerText = `Who did Eve blame when God confronted her after eating the forbidden fruit?   `;
        answer1.innerText += `herself `;
        answer2.innerText += `Adam`;
        answer3.innerText += `the serpent  `;
        answer4.innerText += `God `;
        correct_answer = 3;
    }
    if (randomQuestion == 55) {
        question.innerText = `Who did the serpent blame when God confronted him for his deception?   `;
        answer1.innerText += `Adam `;
        answer2.innerText += `Eve `;
        answer3.innerText += `God  `;
        answer4.innerText += `He never got a chance to talk `;
        correct_answer = 4;
    }
    if (randomQuestion == 56) {
        question.innerText = `Cain built a city, but which of his sons did he name it after?   `;
        answer1.innerText += `Enoch `;
        answer2.innerText += `Irad `;
        answer3.innerText += `Eden  `;
        answer4.innerText += `Cain never built a city `;
        correct_answer = 1;
    }
    if (randomQuestion == 57) {
        question.innerText = `If Cain was killed, he would be avenged ___________   `;
        answer1.innerText += `2 fold `;
        answer2.innerText += `5 fold `;
        answer3.innerText += `7 fold  `;
        answer4.innerText += `17 fold `;
        correct_answer = 3;
    }
    if (randomQuestion == 58) {
        question.innerText = `If Lamech was killed, he would be avenged ___________   `;
        answer1.innerText += `20 fold `;
        answer2.innerText += `77 fold `;
        answer3.innerText += `90 fold  `;
        answer4.innerText += `100 fold `;
        correct_answer = 2;
    }
    if (randomQuestion == 59) {
        question.innerText = `How many wives did Lamech have?   `;
        answer1.innerText += `1 wife `;
        answer2.innerText += `2 wives `;
        answer3.innerText += `3 wives  `;
        answer4.innerText += `4 wives `;
        correct_answer = 2;
    }
    if (randomQuestion == 60) {
        question.innerText = `What were the names of Lamech's wives?   `;
        answer1.innerText += `Chana and Aviva `;
        answer2.innerText += `Shoshana and Romi `;
        answer3.innerText += `Yale and Eliana  `;
        answer4.innerText += `Adah and Zillah `;
        correct_answer = 4;
    }
    if (randomQuestion == 61) {
        question.innerText = `Who said this? "for I have slain a man to my wounding, and a young man to my hurt."   `;
        answer1.innerText += `Cain `;
        answer2.innerText += `Lamech `;
        answer3.innerText += `Nimrod  `;
        answer4.innerText += `Mehujael `;
        correct_answer = 2;
    }
    if (randomQuestion == 62) {
        question.innerText = `Which man in the Bible never sinned   `;
        answer1.innerText += `Job `;
        answer2.innerText += `Noah `;
        answer3.innerText += `Moses  `;
        answer4.innerText += `Jesus `;
        correct_answer = 4;
    }
    if (randomQuestion == 63) {
        question.innerText = `Which man led the Israelites out of Egypt?   `;
        answer1.innerText += `Joshua `;
        answer2.innerText += `Aaron `;
        answer3.innerText += `Moses  `;
        answer4.innerText += `Samson `;
        correct_answer = 3;
    }
    if (randomQuestion == 64) {
        question.innerText = `How many of the tallest mountains were covered in the flood?  `;
        answer1.innerText += `none of them   `;
        answer2.innerText += `some of them  `;
        answer3.innerText += `most of them   `;
        answer4.innerText += `all of them  `;
        correct_answer = 4;
    }
    if (randomQuestion == 65) {
        question.innerText = `Who replaced Judas as one of the 12 original disciples?  `;
        answer1.innerText += `Matthias   `;
        answer2.innerText += `Joseph  `;
        answer3.innerText += `Barsabas   `;
        answer4.innerText += `Justus  `;
        correct_answer = 1;
    }
    if (randomQuestion == 66) {
        question.innerText = `What was the first animal that Noah sent out of the ark?  `;
        answer1.innerText += `a raven   `;
        answer2.innerText += `a dove  `;
        answer3.innerText += `a pigeon   `;
        answer4.innerText += `an eagle  `;
        correct_answer = 1;
    }
    if (randomQuestion == 67) {
        question.innerText = `What was the second animal that Noah sent out of the ark?  `;
        answer1.innerText += `a raven   `;
        answer2.innerText += `a dove  `;
        answer3.innerText += `a pigeon   `;
        answer4.innerText += `an eagle  `;
        correct_answer = 2;
    }
    if (randomQuestion == 68) {
        question.innerText = `What was the third animal that Noah sent out of the ark?  `;
        answer1.innerText += `a raven   `;
        answer2.innerText += `a dove  `;
        answer3.innerText += `a pigeon   `;
        answer4.innerText += `an eagle  `;
        correct_answer = 2;
    }
    if (randomQuestion == 69) {
        question.innerText = `What was the fourth animal that Noah sent out of the ark?  `;
        answer1.innerText += `a raven   `;
        answer2.innerText += `a dove  `;
        answer3.innerText += `a pigeon   `;
        answer4.innerText += `an eagle  `;
        correct_answer = 2;
    }
    if (randomQuestion == 70) {
        question.innerText = `Which women decided to follow Naomi everywhere?  `;
        answer1.innerText += `Ruth   `;
        answer2.innerText += `Orphah  `;
        answer3.innerText += `Mahlon   `;
        answer4.innerText += `Chilion  `;
        correct_answer = 1;
    }
    if (randomQuestion == 71) {
        question.innerText = `Which woman sheltered Israelite spies?  `;
        answer1.innerText += `Jehosheba   `;
        answer2.innerText += `Puah  `;
        answer3.innerText += `Rahab   `;
        answer4.innerText += `Abigail  `;
        correct_answer = 3;
    }
    if (randomQuestion == 72) {
        question.innerText = `What was the name of King Xerxes first wife?  `;
        answer1.innerText += `Queen Esther   `;
        answer2.innerText += `Queen Vashti  `;
        answer3.innerText += `Queen Hadassah   `;
        answer4.innerText += `Queen Bathsheba  `;
        correct_answer = 2;
    }
    if (randomQuestion == 73) {
        question.innerText = `What does the name Immanuel mean?  `;
        answer1.innerText += `Christ the King   `;
        answer2.innerText += `Son of God   `;
        answer3.innerText += `Forgiven   `;
        answer4.innerText += `God with us  `;
        correct_answer = 4;
    }
    if (randomQuestion == 74) {
        question.innerText = `Who was the wisest man in the Bible?  `;
        answer1.innerText += `Darda   `;
        answer2.innerText += `Heman   `;
        answer3.innerText += `Solomon   `;
        answer4.innerText += `Ethan  `;
        correct_answer = 3;
    }
    if (randomQuestion == 75) {
        question.innerText = `What was Moses' sister's name?  `;
        answer1.innerText += `Miriam   `;
        answer2.innerText += `Rebecca   `;
        answer3.innerText += `Chana   `;
        answer4.innerText += `Michal  `;
        correct_answer = 1;
    }
    if (randomQuestion == 76) {
        question.innerText = `Which man in the Bible almost sacrificed their son?  `;
        answer1.innerText += `Abraham   `;
        answer2.innerText += `Jacob   `;
        answer3.innerText += `David   `;
        answer4.innerText += `Isaac  `;
        correct_answer = 1;
    }
    if (randomQuestion == 77) {
        question.innerText = `And thou shalt love the Lord thy God with all thine ________?  `;
        answer1.innerText += `heart   `;
        answer2.innerText += `eyes   `;
        answer3.innerText += `money   `;
        answer4.innerText += `food  `;
        correct_answer = 1;
    }
    if (randomQuestion == 78) {
        question.innerText = `What was the name of the fallen angel in the Bible?  `;
        answer1.innerText += `Abaddon   `;
        answer2.innerText += `Apollyon   `;
        answer3.innerText += `Lucifer   `;
        answer4.innerText += `Wormwood  `;
        correct_answer = 3;
    }
    if (randomQuestion == 79) {
        question.innerText = `What is the longest chapter in the Bible?  `;
        answer1.innerText += `Ezekiel 23   `;
        answer2.innerText += `Psalm 119   `;
        answer3.innerText += `2 Kings 4   `;
        answer4.innerText += `1 Kings 11  `;
        correct_answer = 2;
    }
    if (randomQuestion == 80) {
        question.innerText = `What did Jesus come to do to the law?  `;
        answer1.innerText += `to destroy it   `;
        answer2.innerText += `to improve it   `;
        answer3.innerText += `to fulfill it   `;
        answer4.innerText += `to expand it  `;
        correct_answer = 3;
    }
    if (randomQuestion == 81) {
        question.innerText = `How many basic commandments did God give to the Israelites?  `;
        answer1.innerText += `three   `;
        answer2.innerText += `seven   `;
        answer3.innerText += `ten    `;
        answer4.innerText += `twenty  `;
        correct_answer = 3;
    }
    if (randomQuestion == 82) {
        question.innerText = `Where did Jesus preach his sermon on the mount?  `;
        answer1.innerText += `in a desert   `;
        answer2.innerText += `in the open fields   `;
        answer3.innerText += `on a rooftop    `;
        answer4.innerText += `on a mountain  `;
        correct_answer = 4;
    }
    if (randomQuestion == 83) {
        question.innerText = `What is the name of the beloved city of God?  `;
        answer1.innerText += `Jerusalem   `;
        answer2.innerText += `Samaria   `;
        answer3.innerText += `Bethlehem    `;
        answer4.innerText += `Syria  `;
        correct_answer = 1;
    }
    if (randomQuestion == 84) {
        question.innerText = `In which city was Jesus born?  `;
        answer1.innerText += `Ramah   `;
        answer2.innerText += `Bethlehem   `;
        answer3.innerText += `Judea    `;
        answer4.innerText += `Galilee  `;
        correct_answer = 2;
    }
    if (randomQuestion == 85) {
        question.innerText = `Where did Jesus grow up?  `;
        answer1.innerText += `in Nazareth of Galilee   `;
        answer2.innerText += `in Capernaum of Galilee   `;
        answer3.innerText += `in Bethsaida of Galilee    `;
        answer4.innerText += `in Ramah of Galilee  `;
        correct_answer = 1;
    }
    if (randomQuestion == 86) {
        question.innerText = `What did the Pharisees often call Jesus?  `;
        answer1.innerText += `a good man   `;
        answer2.innerText += `the Son of God   `;
        answer3.innerText += `a carpenter    `;
        answer4.innerText += `a blasphemer  `;
        correct_answer = 4;
    }
    if (randomQuestion == 87) {
        question.innerText = `What did the common people often call Jesus?  `;
        answer1.innerText += `the Son of God   `;
        answer2.innerText += `a Pharisee   `;
        answer3.innerText += `a Sadducee    `;
        answer4.innerText += `a prophet  `;
        correct_answer = 4;
    }
    if (randomQuestion == 88) {
        question.innerText = `Why did most people follow Jesus?  `;
        answer1.innerText += `miracles   `;
        answer2.innerText += `money   `;
        answer3.innerText += `power    `;
        answer4.innerText += `fame  `;
        correct_answer = 1;
    }
    if (randomQuestion == 89) {
        question.innerText = `Why did many people stop following Jesus?  `;
        answer1.innerText += `because he was a false prophet   `;
        answer2.innerText += `because he taught difficult teachings   `;
        answer3.innerText += `because they didn't like him    `;
        answer4.innerText += `because he stopped performing miracles  `;
        correct_answer = 2;
    }
    if (randomQuestion == 90) {
        question.innerText = `Which apostle was shipwrecked?  `;
        answer1.innerText += `Pudens   `;
        answer2.innerText += `Diotrephes   `;
        answer3.innerText += `Paul    `;
        answer4.innerText += `Demas  `;
        correct_answer = 3;
    }
    if (randomQuestion == 91) {
        question.innerText = `How many books are there in the Old Testament?  `;
        answer1.innerText += `27   `;
        answer2.innerText += `39   `;
        answer3.innerText += `46    `;
        answer4.innerText += `51  `;
        correct_answer = 2;
    }
    if (randomQuestion == 92) {
        question.innerText = `How many books are there in the New Testament?  `;
        answer1.innerText += `27   `;
        answer2.innerText += `39   `;
        answer3.innerText += `46    `;
        answer4.innerText += `51  `;
        correct_answer = 1;
    }
    if (randomQuestion == 93) {
        question.innerText = `What idol did the Israelites worship in the wilderness?  `;
        answer1.innerText += `Molech   `;
        answer2.innerText += `Dagon   `;
        answer3.innerText += `a golden calf    `;
        answer4.innerText += `Ashtoreth  `;
        correct_answer = 3;
    }
    if (randomQuestion == 94) {
        question.innerText = `On how many tablets were the 10 commandments written on?  `;
        answer1.innerText += `one   `;
        answer2.innerText += `two   `;
        answer3.innerText += `three    `;
        answer4.innerText += `four  `;
        correct_answer = 2;
    }
    if (randomQuestion == 95) {
        question.innerText = `Jacob slept with his head on a rock, but what did he see in his dream?  `;
        answer1.innerText += `angels ascending and descending a ladder to heaven   `;
        answer2.innerText += `God sitting on his throne   `;
        answer3.innerText += `all the host of heaven    `;
        answer4.innerText += `the garden of Eden  `;
        correct_answer = 1;
    }
    if (randomQuestion == 96) {
        question.innerText = `And he called the name of that place Bethel: but the name of that city was called _____ at the first.  `;
        answer1.innerText += `Put   `;
        answer2.innerText += `Sadeh   `;
        answer3.innerText += `Luz    `;
        answer4.innerText += `Migrash  `;
        correct_answer = 3;
    }
    if (randomQuestion == 97) {
        question.innerText = `What did Cain receive from God after he killed his brother?  `;
        answer1.innerText += `partial blindness   `;
        answer2.innerText += `a thorn in his flesh   `;
        answer3.innerText += `leprosy    `;
        answer4.innerText += `a mark  `;
        correct_answer = 4;
    }
    if (randomQuestion == 98) {
        question.innerText = `What were the names of Jesus' father and mother?  `;
        answer1.innerText += `Zacharias and Elizabeth   `;
        answer2.innerText += `Joseph and Mary   `;
        answer3.innerText += `Simeon and Anna    `;
        answer4.innerText += `Phanuel and Martha  `;
        correct_answer = 2;
    }
    if (randomQuestion == 99) {
        question.innerText = `How many years did Enoch walk with God?  `;
        answer1.innerText += `50 years   `;
        answer2.innerText += `120 years   `;
        answer3.innerText += `300 years    `;
        answer4.innerText += `his entire life  `;
        correct_answer = 3;
    }
    if (randomQuestion == 100) {
        question.innerText = `What happened to Enoch when he was 365 years old  `;
        answer1.innerText += `God took him   `;
        answer2.innerText += `he died   `;
        answer3.innerText += `he had leprosy    `;
        answer4.innerText += `he had a son named Methuselah  `;
        correct_answer = 1;
    }
    if (randomQuestion == 101) {
        question.innerText = `How many churches in Asia did Jesus send messages to in John's Revelation?  `;
        answer1.innerText += `2   `;
        answer2.innerText += `5   `;
        answer3.innerText += `7    `;
        answer4.innerText += `10  `;
        correct_answer = 1;
    }
    if (randomQuestion == 102) {
        question.innerText = `Moses and Aaron were ___________  `;
        answer1.innerText += `shepherds   `;
        answer2.innerText += `friends   `;
        answer3.innerText += `brothers    `;
        answer4.innerText += `Judahites  `;
        correct_answer = 3;
    }
    if (randomQuestion == 103) {
        question.innerText = `What was Jesus doing on the boat when the storm came?  `;
        answer1.innerText += `eating   `;
        answer2.innerText += `praying   `;
        answer3.innerText += `panicking    `;
        answer4.innerText += `sleeping  `;
        correct_answer = 4;
    }
    if (randomQuestion == 104) {
        question.innerText = `How old was Jesus when he died?  `;
        answer1.innerText += `30   `;
        answer2.innerText += `31   `;
        answer3.innerText += `32    `;
        answer4.innerText += `33  `;
        correct_answer = 4;
    }
    if (randomQuestion == 105) {
        question.innerText = `A disciple is not ______ his teacher  `;
        answer1.innerText += `above   `;
        answer2.innerText += `beneath   `;
        answer3.innerText += `equal to    `;
        answer4.innerText += `like  `;
        correct_answer = 1;
    }
    if (randomQuestion == 106) {
        question.innerText = `It is enough for a disciple that he be ________ his teacher  `;
        answer1.innerText += `above   `;
        answer2.innerText += `like   `;
        answer3.innerText += `with    `;
        answer4.innerText += `beneath  `;
        correct_answer = 2;
    }
    if (randomQuestion == 107) {
        question.innerText = `What was the name of Solomon's father?  `;
        answer1.innerText += `David   `;
        answer2.innerText += `Paul   `;
        answer3.innerText += `Jesse    `;
        answer4.innerText += `Noah  `;
        correct_answer = 1;
    }
    if (randomQuestion == 108) {
        question.innerText = `What was the name of Solomon's mother?  `;
        answer1.innerText += `Jezebel   `;
        answer2.innerText += `Bathsheba   `;
        answer3.innerText += `Athaliah    `;
        answer4.innerText += `Maachah  `;
        correct_answer = 2;
    }
    if (randomQuestion == 109) {
        question.innerText = `Who wrote the book of Ecclesiastes?  `;
        answer1.innerText += `Shaphan   `;
        answer2.innerText += `Bildad   `;
        answer3.innerText += `Korah    `;
        answer4.innerText += `Solomon  `;
        correct_answer = 4;
    }
    if (randomQuestion == 110) {
        question.innerText = `What were the names of the 3 Hebrew men that were thrown into the fiery furnace?  `;
        answer1.innerText += `Shadrach, Meshach, and Abed-Nego   `;
        answer2.innerText += `Belteshazzar, Mishael, and Azariah   `;
        answer3.innerText += `Darius, Belshazzar, and Cyrus    `;
        answer4.innerText += `Ahasuerus, Michael, and Zimmah  `;
        correct_answer = 1;
    }
    if (randomQuestion == 111) {
        question.innerText = `Which city did Jonah say would be destroyed?  `;
        answer1.innerText += `Gath   `;
        answer2.innerText += `Maroth   `;
        answer3.innerText += `Shushan    `;
        answer4.innerText += `Nineveh  `;
        correct_answer = 4;
    }
}

function level_2_Questions () {
    /** Difficult Bible Questions */
    if (randomQuestion == 1) {
        question.innerText = `“Who was the tallest man in the Bible? `;
        answer1.innerText += `Goliath `;
        answer2.innerText += `Og King of Bashan `;
        answer3.innerText += `King Saul `;
        answer4.innerText += `Lahmi `;
        correct_answer = 2;
    }
    if (randomQuestion == 2) {
        question.innerText = `What was the name of the man who was an instructor of every craftsman in bronze and iron? `;
        answer1.innerText += `Ethan `;
        answer2.innerText += `Jubal `;
        answer3.innerText += `Tubal-Cain `;
        answer4.innerText += `Seth `;
        correct_answer = 3;
    }
    if (randomQuestion == 3) {
        question.innerText = `In which land did God bury Moses when he died? `;
        answer1.innerText += `Aram `;
        answer2.innerText += `Kush `;
        answer3.innerText += `Egypt `;
        answer4.innerText += `Moab `;
        correct_answer = 4;
    }
    if (randomQuestion == 4) {
        question.innerText = `How old was Adam when he died? `;
        answer1.innerText += `830 years old `;
        answer2.innerText += `888 years old `;
        answer3.innerText += `930 years old `;
        answer4.innerText += `956 years old `;
        correct_answer = 3;
    }
    if (randomQuestion == 5) {
        question.innerText = `What did the Amonites call the giants? `;
        answer1.innerText += `Emims `;
        answer2.innerText += `Zamzummims `;
        answer3.innerText += `Nephilim `;
        answer4.innerText += `Rephaim `;
        correct_answer = 2;
    }
    if (randomQuestion == 6) {
        question.innerText = `What did the Moabites call the giants? `;
        answer1.innerText += `Emims `;
        answer2.innerText += `Zamzummims `;
        answer3.innerText += `Nephilim `;
        answer4.innerText += `Rephaim `;
        correct_answer = 1;
    }
    if (randomQuestion == 7) {
        question.innerText = `Where did Apostle Paul send Tychicus? `;
        answer1.innerText += `Ephesus `;
        answer2.innerText += `Galatia `;
        answer3.innerText += `Corinth `;
        answer4.innerText += `Rome `;
        correct_answer = 1;
    }
    if (randomQuestion == 8) {
        question.innerText = `With whom did Apostle Paul leave his cloak with? `;
        answer1.innerText += `Tychicus `;
        answer2.innerText += `Timothy `;
        answer3.innerText += `Carpus `;
        answer4.innerText += `Demas `;
        correct_answer = 3;
    }
    if (randomQuestion == 9) {
        question.innerText = `After Paul the apostle and others on the ship had landed at Syracuse, how many days did they stay? `;
        answer1.innerText += `1 day `;
        answer2.innerText += `2 days `;
        answer3.innerText += `3 days `;
        answer4.innerText += `4 days `;
        correct_answer = 3;
    }
    if (randomQuestion == 10) {
        question.innerText = `Which ship did Apostle sail on that had the figurehead of the Twin Brothers? `;
        answer1.innerText += `Ship of Antioch `;
        answer2.innerText += `Ship of Constantinople `;
        answer3.innerText += `Ship of Tarshish `;
        answer4.innerText += `Ship of Alexandria `;
        correct_answer = 4;
    }
    if (randomQuestion == 11) {
        question.innerText = `What was the name of the Twin Brothers on the ship which Apostle Paul saild? `;
        answer1.innerText += `Georgios and Alexandra `;
        answer2.innerText += `Castor and Pollux `;
        answer3.innerText += `Nikolaos and Dimitrios `;
        answer4.innerText += `Calypso and Leonidas `;
        correct_answer = 2;
    }
    if (randomQuestion == 12) {
        question.innerText = `What was the name of the man Apostle Paul healed in Melita? `;
        answer1.innerText += `Augusta `;
        answer2.innerText += `Gaius `;
        answer3.innerText += `Publius `;
        answer4.innerText += `His name was not mentioned `;
        correct_answer = 4;
    }
    if (randomQuestion == 13) {
        question.innerText = `Out of all the people Job debated, who was the youngest of them all? `;
        answer1.innerText += `Eliphaz `;
        answer2.innerText += `Bildad `;
        answer3.innerText += `Zophar `;
        answer4.innerText += `Elihu `;
        correct_answer = 4;
    }
    if (randomQuestion == 14) {
        question.innerText = `Job's friend Eliphaz was a... `;
        answer1.innerText += `Temanite `;
        answer2.innerText += `Shuhite `;
        answer3.innerText += `Naamathite `;
        answer4.innerText += `Gazite `;
        correct_answer = 1;
    }
    if (randomQuestion == 15) {
        question.innerText = `Abishai slew how many men with his spear on a given day? `;
        answer1.innerText += `300 men `;
        answer2.innerText += `600 men `;
        answer3.innerText += `1,000 men `;
        answer4.innerText += `10,000 men `;
        correct_answer = 1;
    }
    if (randomQuestion == 16) {
        question.innerText = `Which man tried to purchase the power of the Holy Spirit `;
        answer1.innerText += `Simon `;
        answer2.innerText += `Elymas `;
        answer3.innerText += `Ananias `;
        answer4.innerText += `Demas `;
        correct_answer = 1;
    }
    if (randomQuestion == 17) {
        question.innerText = `What was Elymas the Sorcerer's other name? `;
        answer1.innerText += `Abishai `;
        answer2.innerText += `Belial `;
        answer3.innerText += `Bar-Jesus `;
        answer4.innerText += `Lucius `;
        correct_answer = 3;
    }
    if (randomQuestion == 18) {
        question.innerText = `Paul and Barnabas when to island named Paphos, but what was the name of the man they preached to? `;
        answer1.innerText += `Sergius Paulus `;
        answer2.innerText += `Porcius Festus `;
        answer3.innerText += `Antonius Felix `;
        answer4.innerText += `Cornelius `;
        correct_answer = 1;
    }
    if (randomQuestion == 19) {
        question.innerText = `What was Queen Esther's other name? `;
        answer1.innerText += `Talia `;
        answer2.innerText += `Hadassah `;
        answer3.innerText += `Menucha `;
        answer4.innerText += `Shayna  `;
        correct_answer = 2;
    }
    if (randomQuestion == 20) {
        question.innerText = `When Jesus died on the cross, in how many languages was the sign over his head written in? `;
        answer1.innerText += `1 language `;
        answer2.innerText += `2 languages `;
        answer3.innerText += `3 languages `;
        answer4.innerText += `4 languages  `;
        correct_answer = 3;
    }
    if (randomQuestion == 21) {
        question.innerText = `In Jesus' time, whose image was imprinted on their coins? `;
        answer1.innerText += `Augustus `;
        answer2.innerText += `Caesar `;
        answer3.innerText += `Titus `;
        answer4.innerText += `Domitian  `;
        correct_answer = 2;
    }
    if (randomQuestion == 22) {
        question.innerText = `Who was Jesus' closest disciple? `;
        answer1.innerText += `James `;
        answer2.innerText += `John `;
        answer3.innerText += `Peter `;
        answer4.innerText += `Thomas  `;
        correct_answer = 2;
    }
    if (randomQuestion == 23) {
        question.innerText = `Who killed Asahel? `;
        answer1.innerText += `Abner `;
        answer2.innerText += `Joab `;
        answer3.innerText += `Abishai `;
        answer4.innerText += `Shimei  `;
        correct_answer = 1;
    }
    if (randomQuestion == 24) {
        question.innerText = `Who was the fastest of the sons of Zeruiah? `;
        answer1.innerText += `Joab `;
        answer2.innerText += `Asher `;
        answer3.innerText += `Asahel `;
        answer4.innerText += `Abishai  `;
        correct_answer = 3;
    }
    if (randomQuestion == 25) {
        question.innerText = `Abishai, Joab, and Asahel were the sons of which father? `;
        answer1.innerText += `Zeruiah `;
        answer2.innerText += `Noam `;
        answer3.innerText += `Manoah `;
        answer4.innerText += `Elimelech  `;
        correct_answer = 1;
    }
    if (randomQuestion == 26) {
        question.innerText = `After Absalom had been killed, which man led the Israelites in rebellion against David?  `;
        answer1.innerText += `Shimei `;
        answer2.innerText += `Sheba `;
        answer3.innerText += `Ahitophel `;
        answer4.innerText += `Uri  `;
        correct_answer = 2;
    }
    if (randomQuestion == 27) {
        question.innerText = `Who killed Absalom?  `;
        answer1.innerText += `Joab's army `;
        answer2.innerText += `Joab `;
        answer3.innerText += `Joab's armour bearers `;
        answer4.innerText += `Cushi  `;
        correct_answer = 3;
    }
    if (randomQuestion == 28) {
        question.innerText = `Who begot Nimrod, the mighty hunter before the Lord?  `;
        answer1.innerText += `Cush `;
        answer2.innerText += `Ham `;
        answer3.innerText += `Japheth `;
        answer4.innerText += `Mizraim  `;
        correct_answer = 1;
    }
     if (randomQuestion == 29) {
        question.innerText = `In whose days according to the Bible was the Earth's only language confused and divided into many different languages?  `;
        answer1.innerText += `Serug `;
        answer2.innerText += `Peleg `;
        answer3.innerText += `Joktan `;
        answer4.innerText += `Reu  `;
        correct_answer = 2;
    }
    if (randomQuestion == 30) {
        question.innerText = `What was the name of Peleg's brother?  `;
        answer1.innerText += `Reu `;
        answer2.innerText += `Joktan `;
        answer3.innerText += `Jobab `;
        answer4.innerText += `Serug  `;
        correct_answer = 2;
    }
    if (randomQuestion == 31) {
        question.innerText = `What was the name of Peleg's father?   `;
        answer1.innerText += `Jobab `;
        answer2.innerText += `Ophir `;
        answer3.innerText += `Reu `;
        answer4.innerText += `Eber  `;
        correct_answer = 4;
    }
    if (randomQuestion == 32) {
        question.innerText = `How many sons did Eber have?   `;
        answer1.innerText += `one son `;
        answer2.innerText += `two sons `;
        answer3.innerText += `five sons `;
        answer4.innerText += `eight sons  `;
        correct_answer = 2;
    }
    if (randomQuestion == 33) {
        question.innerText = `Who did Arphaxad beget?   `;
        answer1.innerText += `Salah `;
        answer2.innerText += `Almodad `;
        answer3.innerText += `Hadoram  `;
        answer4.innerText += `Asshur  `;
        correct_answer = 1;
    }
    if (randomQuestion == 34) {
        question.innerText = `Which man in the Bible said this: "and the God that answereth by fire, let him be God"   `;
        answer1.innerText += `Elisha `;
        answer2.innerText += `Elijah `;
        answer3.innerText += `Saul  `;
        answer4.innerText += `Nathan  `;
        correct_answer = 2;
    }
    if (randomQuestion == 35) {
        question.innerText = `Huldah the prophetess, was the wife of which man?   `;
        answer1.innerText += `Achbor `;
        answer2.innerText += `Hasrah `;
        answer3.innerText += `Shallum  `;
        answer4.innerText += `Shaphan  `;
        correct_answer = 3;
    }
    if (randomQuestion == 36) {
        question.innerText = `How many sons did Jesse have?   `;
        answer1.innerText += `six sons `;
        answer2.innerText += `seven sons `;
        answer3.innerText += `eight sons  `;
        answer4.innerText += `nine sons  `;
        correct_answer = 3;
    }
    if (randomQuestion == 37) {
        question.innerText = `Candace was the queen of which nation?  `;
        answer1.innerText += `Ethiopia `;
        answer2.innerText += `Egypt `;
        answer3.innerText += `Persia  `;
        answer4.innerText += `Canaan `;
        correct_answer = 1;
    }
    if (randomQuestion == 38) {
        question.innerText = `Hazael was the king of which nation?  `;
        answer1.innerText += `Jordan `;
        answer2.innerText += `Syria `;
        answer3.innerText += `Lebanon  `;
        answer4.innerText += `Canaan `;
        correct_answer = 2;
    }
    if (randomQuestion == 39) {
        question.innerText = `Jabin was the king of which region?   `;
        answer1.innerText += `Babylon `;
        answer2.innerText += `Assyria `;
        answer3.innerText += `Hazor  `;
        answer4.innerText += `Tarshish `;
        correct_answer = 3;
    }
    if (randomQuestion == 40) {
        question.innerText = `Who slew Sisera?   `;
        answer1.innerText += `Jael `;
        answer2.innerText += `Lapidoth `;
        answer3.innerText += `Heber  `;
        answer4.innerText += `Rizpah `;
        correct_answer = 1;
    }
    if (randomQuestion == 41) {
        question.innerText = `What was the name of Deborah's husband?  `;
        answer1.innerText += `Medad `;
        answer2.innerText += `Heber `;
        answer3.innerText += `Hobab  `;
        answer4.innerText += `Lapidoth `;
        correct_answer = 4;
    }
    if (randomQuestion == 42) {
        question.innerText = `Who slew Sisera?  `;
        answer1.innerText += `Atarah `;
        answer2.innerText += `Jael `;
        answer3.innerText += `Apphia  `;
        answer4.innerText += `Haggith `;
        correct_answer = 2;
    }
    if (randomQuestion == 43) {
        question.innerText = `When Sisera asked Jael for water, what did Jael give him?  `;
        answer1.innerText += `milk `;
        answer2.innerText += `water `;
        answer3.innerText += `honey  `;
        answer4.innerText += `wine `;
        correct_answer = 1;
    }
    if (randomQuestion == 44) {
        question.innerText = `Jabin was the king of which region?  `;
        answer1.innerText += `Assyria `;
        answer2.innerText += `Aram `;
        answer3.innerText += `Philistia  `;
        answer4.innerText += `Canaan `;
        correct_answer = 4;
    }
    if (randomQuestion == 45) {
        question.innerText = `Which man went to war against the king of Canaan?   `;
        answer1.innerText += `Barak `;
        answer2.innerText += `Korah`;
        answer3.innerText += `Jabez  `;
        answer4.innerText += `Bezalel `;
        correct_answer = 1;
    }
    if (randomQuestion == 46) {
        question.innerText = `With what item was Sisera killed with?   `;
        answer1.innerText += `bow and arrow `;
        answer2.innerText += `nail and hammer`;
        answer3.innerText += `sling and stone  `;
        answer4.innerText += `sword and shield `;
        correct_answer = 2;
    }
    if (randomQuestion == 47) {
        question.innerText = `What was wrong with the Israelite army before they entered into war against the Midianites?   `;
        answer1.innerText += `they didn't put their trust in God `;
        answer2.innerText += `they had sinned and offended Almighty God`;
        answer3.innerText += `the size of their army was too large  `;
        answer4.innerText += `there weren't enough soldiers `;
        correct_answer = 3;
    }
    if (randomQuestion == 48) {
        question.innerText = `How many people died in the flood, in the book of Genesis?  `;
        answer1.innerText += `No one died `;
        answer2.innerText += `Some of them died`;
        answer3.innerText += `Most of them died  `;
        answer4.innerText += `Everyone died `;
        correct_answer = 3;
    }
    if (randomQuestion == 49) {
        question.innerText = `What was the name of Gideon's servant?  `;
        answer1.innerText += `Phurah `;
        answer2.innerText += `Ozni `;
        answer3.innerText += `Neriah  `;
        answer4.innerText += `Abdiel `;
        correct_answer = 1;
    }
    if (randomQuestion == 50) {
        question.innerText = `What was Gideon's other name?  `;
        answer1.innerText += `Adonikam `;
        answer2.innerText += `Jerubbaal `;
        answer3.innerText += `Gemariah  `;
        answer4.innerText += `Elzaphan `;
        correct_answer = 2;
    }
    if (randomQuestion == 51) {
        question.innerText = `What was the name of the first river in Genesis chapter 2?  `;
        answer1.innerText += `Euphrates `;
        answer2.innerText += `Hiddekel `;
        answer3.innerText += `Pishon  `;
        answer4.innerText += `Gihon `;
        correct_answer = 3;
    }
    if (randomQuestion == 52) {
        question.innerText = `In Genesis chapter 2, in which land did the Bible say the gold was good?  `;
        answer1.innerText += `Ethiopia `;
        answer2.innerText += `Assyria `;
        answer3.innerText += `Eden  `;
        answer4.innerText += `Havilah `;
        correct_answer = 4;
    }
    if (randomQuestion == 53) {
        question.innerText = `Which river did the Bible say would dry up?  `;
        answer1.innerText += `The Jordan `;
        answer2.innerText += `Kidron `;
        answer3.innerText += `The Nile  `;
        answer4.innerText += `Euphrates `;
        correct_answer = 4;
    }
    if (randomQuestion == 54) {
        question.innerText = `Which river in Genesis chapter 2 went towards Assyria?  `;
        answer1.innerText += `Gihon `;
        answer2.innerText += `Hiddekel `;
        answer3.innerText += `Pishon  `;
        answer4.innerText += `Jabbok `;
        correct_answer = 2;
    }
    if (randomQuestion == 55) {
        question.innerText = `How many Israelites did Moses lead out of Egypt?  `;
        answer1.innerText += `more than ten thousand `;
        answer2.innerText += `more than one hundred thousand `;
        answer3.innerText += `more than 1 million  `;
        answer4.innerText += `more than 10 million `;
        correct_answer = 3;
    }
    if (randomQuestion == 56) {
        question.innerText = `Jannes and Jambres resisted which man?  `;
        answer1.innerText += `Moses `;
        answer2.innerText += `Elijah `;
        answer3.innerText += `Gideon  `;
        answer4.innerText += `Cyrus `;
        correct_answer = 1;
    }
    if (randomQuestion == 57) {
        question.innerText = `How many children did Job beget?  `;
        answer1.innerText += `five `;
        answer2.innerText += `ten `;
        answer3.innerText += `fifteen  `;
        answer4.innerText += `twenty `;
        correct_answer = 4;
    }
    if (randomQuestion == 58) {
        question.innerText = `Upon which mountain did Noah's ark rest upon after the flood?  `;
        answer1.innerText += `Moriah `;
        answer2.innerText += `Ararat `;
        answer3.innerText += `Halak  `;
        answer4.innerText += `Zalmon  `;
        correct_answer = 2;
    }
    if (randomQuestion == 59) {
        question.innerText = `In which chapter of Genesis does it talk about God's rainbow?  `;
        answer1.innerText += `Chapter 6 `;
        answer2.innerText += `Chapter 7 `;
        answer3.innerText += `Chapter 8  `;
        answer4.innerText += `Chapter 9  `;
        correct_answer = 4;
    }
    if (randomQuestion == 60) {
        question.innerText = `Which of Noah's sons saw his nakedness?  `;
        answer1.innerText += `Shem  `;
        answer2.innerText += `Ham  `;
        answer3.innerText += `Japheth  `;
        answer4.innerText += `Gomer  `;
        correct_answer = 2;
    }
    if (randomQuestion == 61) {
        question.innerText = `How many years did Noah live for?  `;
        answer1.innerText += `815 years  `;
        answer2.innerText += `860 years  `;
        answer3.innerText += `910 years  `;
        answer4.innerText += `950 years  `;
        correct_answer = 4;
    }
    if (randomQuestion == 62) {
        question.innerText = `In Genesis 12, which land did the Bible say was east of Bethel?  `;
        answer1.innerText += `Ai  `;
        answer2.innerText += `Luz  `;
        answer3.innerText += `Beth Aven  `;
        answer4.innerText += `Gilgal  `;
        correct_answer = 1;
    }
    if (randomQuestion == 63) {
        question.innerText = `Which man did God tell not to go down to Egypt?  `;
        answer1.innerText += `Abraham   `;
        answer2.innerText += `Isaac  `;
        answer3.innerText += `Jacob  `;
        answer4.innerText += `Saul  `;
        correct_answer = 2;
    }
    if (randomQuestion == 64) {
        question.innerText = `How many times was Abraham's wife taken away from him because of her great beauty?  `;
        answer1.innerText += `once   `;
        answer2.innerText += `twice  `;
        answer3.innerText += `thrice  `;
        answer4.innerText += `four times  `;
        correct_answer = 2;
    }
    if (randomQuestion == 65) {
        question.innerText = `In which chapter of Genesis did God call Abraham a prophet?  `;
        answer1.innerText += `Chapter 20   `;
        answer2.innerText += `Chapter 23  `;
        answer3.innerText += `Chapter 25  `;
        answer4.innerText += `God never called Abraham a prophet  `;
        correct_answer = 1;
    }
    if (randomQuestion == 66) {
        question.innerText = `In Genesis 13, after Abraham and Lot left Egypt, in which direction did they go?  `;
        answer1.innerText += `North    `;
        answer2.innerText += `East   `;
        answer3.innerText += `South   `;
        answer4.innerText += `West  `;
        correct_answer = 3;
    }
    if (randomQuestion == 67) {
        question.innerText = `What was the first plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `Darkness that could be felt   `;
        answer3.innerText += `Turning their water into blood   `;
        answer4.innerText += `Turning their rods into snakes  `;
        correct_answer = 3;
    }
    if (randomQuestion == 68) {
        question.innerText = `What was the second plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `Darkness that could be felt   `;
        answer3.innerText += `Turning their water into blood   `;
        answer4.innerText += `Turning their rods into snakes  `;
        correct_answer = 1;
    }
    if (randomQuestion == 69) {
        question.innerText = `What was the third plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `turning their water into blood  `;
        correct_answer = 3;
    }
    if (randomQuestion == 70) {
        question.innerText = `What was the fourth plague with which God plagued Egypt?  `;
        answer1.innerText += `Frogs    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `turning their water into blood  `;
        correct_answer = 2;
    }
    if (randomQuestion == 71) {
        question.innerText = `What was the fifth plague with which God plagued Egypt?  `;
        answer1.innerText += `body sores    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `the death of their livestock  `;
        correct_answer = 4;
    }
    if (randomQuestion == 72) {
        question.innerText = `What was the sixth plague with which God plagued Egypt?  `;
        answer1.innerText += `body sores    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `lice   `;
        answer4.innerText += `the death of their livestock  `;
        correct_answer = 1;
    }
    if (randomQuestion == 73) {
        question.innerText = `What was the seventh plague with which God plagued Egypt?  `;
        answer1.innerText += `body sores    `;
        answer2.innerText += `flies   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `the death of their livestock  `;
        correct_answer = 3;
    }
    if (randomQuestion == 74) {
        question.innerText = `What was the eighth plague with which God plagued Egypt?  `;
        answer1.innerText += `the deaths of their firstborn, both man and beast    `;
        answer2.innerText += `darkness that could be felt   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `locusts  `;
        correct_answer = 4;
    }
    if (randomQuestion == 75) {
        question.innerText = `What was the ninth plague with which God plagued Egypt?  `;
        answer1.innerText += `the deaths of their firstborn, both man and beast    `;
        answer2.innerText += `darkness that could be felt   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `locusts  `;
        correct_answer = 2;
    }
    if (randomQuestion == 76) {
        question.innerText = `What was the tenth plague with which God plagued Egypt?  `;
        answer1.innerText += `the deaths of their firstborn, both man and beast    `;
        answer2.innerText += `darkness that could be felt   `;
        answer3.innerText += `hail and fire   `;
        answer4.innerText += `locusts  `;
        correct_answer = 1;
    }
    if (randomQuestion == 77) {
        question.innerText = `When the Lord God plagued Egypt, what was the name of the land that was not plagued?  `;
        answer1.innerText += `Avaris    `;
        answer2.innerText += `Goshen   `;
        answer3.innerText += `Noph   `;
        answer4.innerText += `Zoan  `;
        correct_answer = 2;
    }
    if (randomQuestion == 78) {
        question.innerText = `How many nights did Daniel spend in the lion's den?  `;
        answer1.innerText += `1 night    `;
        answer2.innerText += `2 nights   `;
        answer3.innerText += `3 nights   `;
        answer4.innerText += `6 nights  `;
        correct_answer = 1;
    }
    if (randomQuestion == 79) {
        question.innerText = `When God plagued Egypt with darkness, for how many days were they not able to move around?  `;
        answer1.innerText += `1 day    `;
        answer2.innerText += `2 days   `;
        answer3.innerText += `3 days   `;
        answer4.innerText += `6 days  `;
        correct_answer = 3;
    }
    if (randomQuestion == 80) {
        question.innerText = `On which day did God create light?  `;
        answer1.innerText += `day one    `;
        answer2.innerText += `day two   `;
        answer3.innerText += `day three   `;
        answer4.innerText += `day four  `;
        correct_answer = 1;
    }
    if (randomQuestion == 81) {
        question.innerText = `On which day did God create the heavens?  `;
        answer1.innerText += `day one    `;
        answer2.innerText += `day two   `;
        answer3.innerText += `day three   `;
        answer4.innerText += `day four  `;
        correct_answer = 2;
    }
    if (randomQuestion == 82) {
        question.innerText = `On which day did God create the land and the seas?  `;
        answer1.innerText += `day one    `;
        answer2.innerText += `day two   `;
        answer3.innerText += `day three   `;
        answer4.innerText += `day four  `;
        correct_answer = 3;
    }
    if (randomQuestion == 83) {
        question.innerText = `On which day did God create plants and trees?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 1;
    }
    if (randomQuestion == 84) {
        question.innerText = `On which day did God create the Sun, moon and stars?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 2;
    }
    if (randomQuestion == 85) {
        question.innerText = `On which day did God create the birds and sea mammals?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 3;
    }
    if (randomQuestion == 86) {
        question.innerText = `On which day did God create the land animals and humans?  `;
        answer1.innerText += `day three    `;
        answer2.innerText += `day four   `;
        answer3.innerText += `day five   `;
        answer4.innerText += `day six  `;
        correct_answer = 4;
    }
    if (randomQuestion == 87) {
        question.innerText = `Before God caused it to rain on the Earth in the beginning, what watered the ground?  `;
        answer1.innerText += `a mist    `;
        answer2.innerText += `an angel   `;
        answer3.innerText += `the river of Eden   `;
        answer4.innerText += `the ground din't need watering yet  `;
        correct_answer = 1;
    }
    if (randomQuestion == 88) {
        question.innerText = `How many wives did Elkanah have?  `;
        answer1.innerText += `1 wife    `;
        answer2.innerText += `2 wives   `;
        answer3.innerText += `3 wives   `;
        answer4.innerText += `4 wives  `;
        correct_answer = 2;
    }
    if (randomQuestion == 89) {
        question.innerText = `Which of Elkanah's wives kept making fun of Hannah?  `;
        answer1.innerText += `Peninnah    `;
        answer2.innerText += `Aviva   `;
        answer3.innerText += `Elisheva   `;
        answer4.innerText += `Hadassah  `;
        correct_answer = 1;
    }
    if (randomQuestion == 90) {
        question.innerText = `Why did Peninnah keep making fun of Hannah?  `;
        answer1.innerText += `Because she was fat    `;
        answer2.innerText += `Because she was blind   `;
        answer3.innerText += `Because she was barren   `;
        answer4.innerText += `Because she was lame  `;
        correct_answer = 3;
    }
    if (randomQuestion == 91) {
        question.innerText = `How many siblings did Samuel have?  `;
        answer1.innerText += `He didn't have any siblings    `;
        answer2.innerText += `1 sibling   `;
        answer3.innerText += `3 siblings   `;
        answer4.innerText += `5 siblings  `;
        correct_answer = 4;
    }
    if (randomQuestion == 92) {
        question.innerText = `After Cain killed his brother Abel, and became a fugitive, in which land did he dwell?  `;
        answer1.innerText += `Nod    `;
        answer2.innerText += `Cush   `;
        answer3.innerText += `Haran   `;
        answer4.innerText += `Mesopotamia  `;
        correct_answer = 1;
    }
    if (randomQuestion == 93) {
        question.innerText = `Nod was ______ of Eden  `;
        answer1.innerText += `North    `;
        answer2.innerText += `East   `;
        answer3.innerText += `South   `;
        answer4.innerText += `West  `;
        correct_answer = 2;
    }
    if (randomQuestion == 94) {
        question.innerText = `Who was the father of all who dwell in tents and have cattle?  `;
        answer1.innerText += `Jabal    `;
        answer2.innerText += `Jubal   `;
        answer3.innerText += `Tubal-Cain   `;
        answer4.innerText += `Chalcol  `;
        correct_answer = 1;
    }
    if (randomQuestion == 95) {
        question.innerText = `Who was the father of all who handle the harp and organ?  `;
        answer1.innerText += `Jabal    `;
        answer2.innerText += `Jubal   `;
        answer3.innerText += `Tubal-Cain   `;
        answer4.innerText += `Chalcol  `;
        correct_answer = 2;
    }
    if (randomQuestion == 96) {
        question.innerText = `Every year, Elkanah and his wives went to _________ to worship and sacrifice to the Lord of Hosts  `;
        answer1.innerText += `Shiloh    `;
        answer2.innerText += `Jerusalem   `;
        answer3.innerText += `Bethel   `;
        answer4.innerText += `Israel  `;
        correct_answer = 1;
    }
    if (randomQuestion == 97) {
        question.innerText = `How often did Peninnah provoke Hannah?  `;
        answer1.innerText += `Every day    `;
        answer2.innerText += `Every week   `;
        answer3.innerText += `Every month   `;
        answer4.innerText += `Every year  `;
        correct_answer = 4;
    }
    if (randomQuestion == 98) {
        question.innerText = `What did Samuel's mom make for him every year, when she came to Shiloh every year to sacrifice?  `;
        answer1.innerText += `bread and cakes    `;
        answer2.innerText += `sandals   `;
        answer3.innerText += `A little coat   `;
        answer4.innerText += `a blanket  `;
        correct_answer = 3;
    }
    if (randomQuestion == 99) {
        question.innerText = `How often did Hannah weep?  `;
        answer1.innerText += `Every day    `;
        answer2.innerText += `Every week   `;
        answer3.innerText += `Every month   `;
        answer4.innerText += `Every year  `;
        correct_answer = 4;
    }
    if (randomQuestion == 100) {
        question.innerText = `How many sons did Elkanah think he was worth more than to Hannah?  `;
        answer1.innerText += `1 son    `;
        answer2.innerText += `5 sons   `;
        answer3.innerText += `10 sons   `;
        answer4.innerText += `20 sons  `;
        correct_answer = 3;
    }
    if (randomQuestion == 101) {
        question.innerText = `When did Hannah pray at Shiloh?  `;
        answer1.innerText += `after eating    `;
        answer2.innerText += `after making her vow   `;
        answer3.innerText += `after being provoked   `;
        answer4.innerText += `after washing her hands  `;
        correct_answer = 1;
    }
    if (randomQuestion == 102) {
        question.innerText = `What did Eli think of Hannah when he saw her praying?  `;
        answer1.innerText += `he thought she was drunk    `;
        answer2.innerText += `he thought she was depressed   `;
        answer3.innerText += `he thought she was a sinner   `;
        answer4.innerText += `he thought she was devoted  `;
        correct_answer = 1;
    }
    if (randomQuestion == 103) {
        question.innerText = `Where did Elkanah and his wives live?  `;
        answer1.innerText += `Ephraim    `;
        answer2.innerText += `Ramah   `;
        answer3.innerText += `Sechu   `;
        answer4.innerText += `Hebron  `;
        correct_answer = 2;
    }
    if (randomQuestion == 104) {
        question.innerText = `What was the name of Elkanah's father?  `;
        answer1.innerText += `Galal    `;
        answer2.innerText += `Zephaniah   `;
        answer3.innerText += `Jeroham   `;
        answer4.innerText += `Asa  `;
        correct_answer = 3;
    }
    if (randomQuestion == 105) {
        question.innerText = `Prophet Samuel died in ________  `;
        answer1.innerText += `Ramathaim Zophim    `;
        answer2.innerText += `Gibeah   `;
        answer3.innerText += `Ramath-negeb   `;
        answer4.innerText += `Shechem  `;
        correct_answer = 1;
    }
    if (randomQuestion == 106) {
        question.innerText = `And David arose, and went down to the wilderness of _______.  `;
        answer1.innerText += `Ziph    `;
        answer2.innerText += `En-gedi   `;
        answer3.innerText += `Sin   `;
        answer4.innerText += `Paran  `;
        correct_answer = 4;
    }
    if (randomQuestion == 107) {
        question.innerText = `Why did Hannah stop going to Shiloh every year to offer the sacrifice?  `;
        answer1.innerText += `she was sad    `;
        answer2.innerText += `because she was barren   `;
        answer3.innerText += `she hadn't weaned her child yet   `;
        answer4.innerText += `she was unclean  `;
        correct_answer = 3;
    }
    if (randomQuestion == 108) {
        question.innerText = `When Hannah finally returned to Shiloh with her son, what did she bring?  `;
        answer1.innerText += `3 bullocks, one ephah of flour, and a bottle of wine    `;
        answer2.innerText += `3 lambs, two ephahs of flour, and grain offerings   `;
        answer3.innerText += `2 doves and sin offerings   `;
        answer4.innerText += `1 ram  `;
        correct_answer = 1;
    }
    if (randomQuestion == 109) {
        question.innerText = `What promise did Hannah make to God concerning Samuel's hair?  `;
        answer1.innerText += `Hannah never made a promise about Samuel's hair    `;
        answer2.innerText += `his hair would be tied into 7 knots   `;
        answer3.innerText += `some of his hair would be stored for a ritual   `;
        answer4.innerText += `his hair would not be cut  `;
        correct_answer = 4;
    }
    if (randomQuestion == 110) {
        question.innerText = `What happened to Hannah after she finished talking to Eli?  `;
        answer1.innerText += `she offered a burn offering to the Lord    `;
        answer2.innerText += `she was no longer sad   `;
        answer3.innerText += `Peninnah provoked her again   `;
        answer4.innerText += `Eli thought she was drunk  `;
        correct_answer = 2;
    }
    if (randomQuestion == 111) {
        question.innerText = `What did God place on the east of the garden of Eden?  `;
        answer1.innerText += `a fiery spirit and a bronze gate    `;
        answer2.innerText += `archangels and cherubim   `;
        answer3.innerText += `Cherubims and a flaming sword   `;
        answer4.innerText += `Jesus and the Holy Spirit  `;
        correct_answer = 3;
    }
    if (randomQuestion == 112) {
        question.innerText = `How many pairs of clean animals did Noah take into the ark?  `;
        answer1.innerText += `1 pair    `;
        answer2.innerText += `2 pairs   `;
        answer3.innerText += `6 pairs   `;
        answer4.innerText += `7 pairs  `;
        correct_answer = 4;
    }
    if (randomQuestion == 113) {
        question.innerText = `During the flood, for how many days did it rain upon the Earth?  `;
        answer1.innerText += `40 days    `;
        answer2.innerText += `100 days   `;
        answer3.innerText += `about 1 year   `;
        answer4.innerText += `about 2 years  `;
        correct_answer = 1;
    }
    if (randomQuestion == 114) {
        question.innerText = `How many pairs of unclean animals did Noah take into the ark?  `;
        answer1.innerText += `1 pair    `;
        answer2.innerText += `2 pairs   `;
        answer3.innerText += `6 pairs   `;
        answer4.innerText += `7 pairs  `;
        correct_answer = 2;
    }
    if (randomQuestion == 115) {
        question.innerText = `How old was Noah when the flood started?  `;
        answer1.innerText += `500    `;
        answer2.innerText += `599   `;
        answer3.innerText += `600   `;
        answer4.innerText += `601  `;
        correct_answer = 3;
    }
    if (randomQuestion == 116) {
        question.innerText = `How many humans entered Noah's ark?  `;
        answer1.innerText += `1 human    `;
        answer2.innerText += `2 humans  `;
        answer3.innerText += `8 humans   `;
        answer4.innerText += `16 humans  `;
        correct_answer = 3;
    }
    if (randomQuestion == 117) {
        question.innerText = `What type of material did Noah make the ark out of?  `;
        answer1.innerText += `cedar    `;
        answer2.innerText += `sycamore wood  `;
        answer3.innerText += `fir   `;
        answer4.innerText += `gopher wood  `;
        correct_answer = 4;
    }
    if (randomQuestion == 118) {
        question.innerText = `What was the length of Noah's ark?  `;
        answer1.innerText += `150 cubits    `;
        answer2.innerText += `200 cubits  `;
        answer3.innerText += `250 cubits   `;
        answer4.innerText += `300 cubits  `;
        correct_answer = 4;
    }
    if (randomQuestion == 119) {
        question.innerText = `What was the width of Noah's ark?  `;
        answer1.innerText += `50 cubits   `;
        answer2.innerText += `100 cubits  `;
        answer3.innerText += `150 cubits   `;
        answer4.innerText += `200 cubits  `;
        correct_answer = 1;
    }
    if (randomQuestion == 120) {
        question.innerText = `What was the height of Noah's ark?  `;
        answer1.innerText += `30 cubits   `;
        answer2.innerText += `60 cubits  `;
        answer3.innerText += `90 cubits   `;
        answer4.innerText += `120 cubits  `;
        correct_answer = 1;
    }
    if (randomQuestion == 121) {
        question.innerText = `What is the shortest verse in the Bible?  `;
        answer1.innerText += `Exodus 20:15   `;
        answer2.innerText += `John 11:35  `;
        answer3.innerText += `Luke 17:32   `;
        answer4.innerText += `1 Thessalonians 5:17  `;
        correct_answer = 2;
    }
    if (randomQuestion == 122) {
        question.innerText = `Did Noah's ark have any windows, and if so, how many?  `;
        answer1.innerText += `1 window   `;
        answer2.innerText += `2 windows  `;
        answer3.innerText += `3 windows   `;
        answer4.innerText += `4 windows  `;
        correct_answer = 1;
    }
    if (randomQuestion == 123) {
        question.innerText = `They went into Noah's ark, __________________, male and female.  `;
        answer1.innerText += `one by one   `;
        answer2.innerText += `two by two  `;
        answer3.innerText += `four by four   `;
        answer4.innerText += `seven by seven  `;
        correct_answer = 2;
    }
    if (randomQuestion == 124) {
        question.innerText = `How many days after Noah initially went into the ark did the flood start?  `;
        answer1.innerText += `1 day   `;
        answer2.innerText += `7 days  `;
        answer3.innerText += `21 days   `;
        answer4.innerText += `30 days  `;
        correct_answer = 2;
    }
    if (randomQuestion == 125) {
        question.innerText = `On which date did the fountains of the great deep break forth?  `;
        answer1.innerText += `7th month and 3rd day   `;
        answer2.innerText += `2nd month and 1st day  `;
        answer3.innerText += `7th month and 21 day   `;
        answer4.innerText += `2nd month and 17th day  `;
        correct_answer = 4;
    }
    if (randomQuestion == 126) {
        question.innerText = `Who shut the door up when everyone had entered the Ark?  `;
        answer1.innerText += `Noah   `;
        answer2.innerText += `an Angel  `;
        answer3.innerText += `God   `;
        answer4.innerText += `there was no door to the ark  `;
        correct_answer = 3;
    }
    if (randomQuestion == 127) {
        question.innerText = `What was the name of the priest of Midian whose daughters Moses helped?  `;
        answer1.innerText += `Jethro   `;
        answer2.innerText += `Uri  `;
        answer3.innerText += `Noam   `;
        answer4.innerText += `Chochin  `;
        correct_answer = 1;
    }
    if (randomQuestion == 128) {
        question.innerText = `...the city of the Ephesians is ___________ of the great Artemis, and of the image which fell down from _____  `;
        answer1.innerText += `the country; Dionysus   `;
        answer2.innerText += `Holy Protector; Athena  `;
        answer3.innerText += `temple Guardian; Zeus   `;
        answer4.innerText += `haven; Hermes  `;
        correct_answer = 3;
    }
    if (randomQuestion == 129) {
        question.innerText = `How many days did the flood last for before it was abated?  `;
        answer1.innerText += `40 days   `;
        answer2.innerText += `150 days  `;
        answer3.innerText += `1 year   `;
        answer4.innerText += `7 years  `;
        correct_answer = 2;
    }
    if (randomQuestion == 130) {
        question.innerText = `How many days did the flood last for before it was abated?  `;
        answer1.innerText += `40 days   `;
        answer2.innerText += `150 days  `;
        answer3.innerText += `1 year   `;
        answer4.innerText += `7 years  `;
        correct_answer = 2;
    }
    if (randomQuestion == 131) {
        question.innerText = `On which date did Noah's Ark come to rest upon a mountain?  `;
        answer1.innerText += `7 month and 21st day   `;
        answer2.innerText += `2 month and 12th day  `;
        answer3.innerText += `7 month and 17th day   `;
        answer4.innerText += `2 month and 5th day  `;
        correct_answer = 3;
    }
    if (randomQuestion == 132) {
        question.innerText = `Who was Gamaliel  `;
        answer1.innerText += `A Sadducee   `;
        answer2.innerText += `A Pharisee  `;
        answer3.innerText += `A fisherman   `;
        answer4.innerText += `A tax collector  `;
        correct_answer = 2;
    }
    if (randomQuestion == 133) {
        question.innerText = `Who was Theudas  `;
        answer1.innerText += `A Sadducee   `;
        answer2.innerText += `A Pharisee  `;
        answer3.innerText += `A leader   `;
        answer4.innerText += `A shepherd  `;
        correct_answer = 3;
    }
    if (randomQuestion == 134) {
        question.innerText = `On which day were the tops of the mountains seen?  `;
        answer1.innerText += `1st day of the 10 month   `;
        answer2.innerText += `2nd day of the 5th month  `;
        answer3.innerText += `3rd day of the 3rd month   `;
        answer4.innerText += `4th day of the 1st month  `;
        correct_answer = 1;
    }
    if (randomQuestion == 135) {
        question.innerText = `On which date did Noah remove the covering of the ark?  `;
        answer1.innerText += `1st day of the 10 month   `;
        answer2.innerText += `1st day of the 5th month  `;
        answer3.innerText += `1st day of the 3rd month   `;
        answer4.innerText += `1st day of the 1st month  `;
        correct_answer = 4;
    }
    if (randomQuestion == 136) {
        question.innerText = `On which date did Noah and his family exit the ark?  `;
        answer1.innerText += `2nd month and 13th day   `;
        answer2.innerText += `2nd month and 27th day  `;
        answer3.innerText += `5th month and 6th day   `;
        answer4.innerText += `5th month and 20th day  `;
        correct_answer = 2;
    }
    if (randomQuestion == 137) {
        question.innerText = `When Naomi came to Bethlehem, what did she tell them to call her?  `;
        answer1.innerText += `Lo-Ruhamah   `;
        answer2.innerText += `Mahershalalhashbaz  `;
        answer3.innerText += `Beriah   `;
        answer4.innerText += `Mara  `;
        correct_answer = 4;
    }
    if (randomQuestion == 138) {
        question.innerText = `What does the name Benjamin mean?  `;
        answer1.innerText += `Son of the right hand   `;
        answer2.innerText += `Heard  `;
        answer3.innerText += `Dwelling   `;
        answer4.innerText += `Honor  `;
        correct_answer = 1;
    }
    if (randomQuestion == 139) {
        question.innerText = `What does the name Reuben mean?  `;
        answer1.innerText += `Behold, a son   `;
        answer2.innerText += `Heard  `;
        answer3.innerText += `Honor   `;
        answer4.innerText += `Attached  `;
        correct_answer = 1;
    }
    if (randomQuestion == 140) {
        question.innerText = `What does the name Simeon mean?  `;
        answer1.innerText += `Behold, a son   `;
        answer2.innerText += `Heard  `;
        answer3.innerText += `Wrestling   `;
        answer4.innerText += `Praise  `;
        correct_answer = 2;
    }
    if (randomQuestion == 141) {
        question.innerText = `What does the name Samuel mean?  `;
        answer1.innerText += `God heard   `;
        answer2.innerText += `Blessing  `;
        answer3.innerText += `Wrestling   `;
        answer4.innerText += `Saved  `;
        correct_answer = 1;
    }
    if (randomQuestion == 142) {
        question.innerText = `What does the name Levi mean?  `;
        answer1.innerText += `a troop comes   `;
        answer2.innerText += `Judging  `;
        answer3.innerText += `Wrestling   `;
        answer4.innerText += `Attached  `;
        correct_answer = 4;
    }
    if (randomQuestion == 143) {
        question.innerText = `What does the name Judah mean?  `;
        answer1.innerText += `a troop comes   `;
        answer2.innerText += `Judging  `;
        answer3.innerText += `Wrestling   `;
        answer4.innerText += `Praise  `;
        correct_answer = 4;
    }
    if (randomQuestion == 144) {
        question.innerText = `What does the name Dan mean?  `;
        answer1.innerText += `a troop comes   `;
        answer2.innerText += `Judging  `;
        answer3.innerText += `Wrestling   `;
        answer4.innerText += `Blessed  `;
        correct_answer = 2;
    }
    if (randomQuestion == 145) {
        question.innerText = `What does the name Naphtali mean?  `;
        answer1.innerText += `a troop comes   `;
        answer2.innerText += `Praise`;
        answer3.innerText += `Wrestling   `;
        answer4.innerText += `Blessed  `;
        correct_answer = 3;
    }
    if (randomQuestion == 146) {
        question.innerText = `What does the name Gad mean?  `;
        answer1.innerText += `a troop comes   `;
        answer2.innerText += `Dwelling`;
        answer3.innerText += `Wages   `;
        answer4.innerText += `Blessed  `;
        correct_answer = 1;
    }
    if (randomQuestion == 147) {
        question.innerText = `What does the name Asher mean?  `;
        answer1.innerText += `the name has no meaning   `;
        answer2.innerText += `Dwelling`;
        answer3.innerText += `Wages   `;
        answer4.innerText += `Blessed  `;
        correct_answer = 4;
    }
    if (randomQuestion == 148) {
        question.innerText = `What does the name Issachar mean?  `;
        answer1.innerText += `the name has no meaning   `;
        answer2.innerText += `Adding`;
        answer3.innerText += `Wages   `;
        answer4.innerText += `Blessed  `;
        correct_answer = 3;
    }
    if (randomQuestion == 149) {
        question.innerText = `What does the name Zebulun mean?  `;
        answer1.innerText += `the name has no meaning   `;
        answer2.innerText += `Adding`;
        answer3.innerText += `Attached   `;
        answer4.innerText += `Dwelling  `;
        correct_answer = 4;
    }
    if (randomQuestion == 150) {
        question.innerText = `What does the name Dinah mean?  `;
        answer1.innerText += `the name has no meaning   `;
        answer2.innerText += `Adding`;
        answer3.innerText += `Judging   `;
        answer4.innerText += `Behold, a son  `;
        correct_answer = 1;
    }
    if (randomQuestion == 151) {
        question.innerText = `What does the name Joseph mean?  `;
        answer1.innerText += `Reward   `;
        answer2.innerText += `Praise`;
        answer3.innerText += `Adding   `;
        answer4.innerText += `the name has no meaning  `;
        correct_answer = 3;
    }
    if (randomQuestion == 152) {
        question.innerText = `What does the name Bethel mean?  `;
        answer1.innerText += `good health   `;
        answer2.innerText += `seen by God`;
        answer3.innerText += `love of God   `;
        answer4.innerText += `House of God  `;
        correct_answer = 4;
    }
    if (randomQuestion == 153) {
        question.innerText = `What does the name Allon Bachuth mean?  `;
        answer1.innerText += `Terebinth of weeping   `;
        answer2.innerText += `son of sorrow   `;
        answer3.innerText += `Shadow of Death   `;
        answer4.innerText += `Hill of sorrow  `;
        correct_answer = 1;
    }
    if (randomQuestion == 154) {
        question.innerText = `What does the name Ben-Oni mean?  `;
        answer1.innerText += `He causes pain   `;
        answer2.innerText += `No glory`;
        answer3.innerText += `Son of my sorrow   `;
        answer4.innerText += `the name has no meaning  `;
        correct_answer = 3;
    }
    if (randomQuestion == 155) {
        question.innerText = `What does the name Ichabod mean?  `;
        answer1.innerText += `He causes pain   `;
        answer2.innerText += `No glory`;
        answer3.innerText += `Son of my sorrow   `;
        answer4.innerText += `the name has no meaning  `;
        correct_answer = 2;
    }
    if (randomQuestion == 156) {
        question.innerText = `What does the name Jabez mean?  `;
        answer1.innerText += `He causes pain   `;
        answer2.innerText += `No glory   `;
        answer3.innerText += `Son of my sorrow   `;
        answer4.innerText += `the name has no meaning  `;
        correct_answer = 1;
    }
    if (randomQuestion == 157) {
        question.innerText = `What does the name Lo-Ammi mean?  `;
        answer1.innerText += `Swift to the spoil   `;
        answer2.innerText += `No mercy  `;
        answer3.innerText += `In Tragedy   `;
        answer4.innerText += `Not my people  `;
        correct_answer = 4;
    }
    if (randomQuestion == 158) {
        question.innerText = `What does the name Beriah mean?  `;
        answer1.innerText += `Swift to the spoil   `;
        answer2.innerText += `No mercy  `;
        answer3.innerText += `In Tragedy   `;
        answer4.innerText += `Not my people  `;
        correct_answer = 3;
    }
    if (randomQuestion == 159) {
        question.innerText = `What does the name Lo-Ruhamah mean?  `;
        answer1.innerText += `Swift to the spoil   `;
        answer2.innerText += `No mercy  `;
        answer3.innerText += `In Tragedy   `;
        answer4.innerText += `Not my people  `;
        correct_answer = 2;
    }
    if (randomQuestion == 160) {
        question.innerText = `What does the name Maher-Shalal-Hash-Baz mean?  `;
        answer1.innerText += `Swift to the spoil   `;
        answer2.innerText += `No mercy  `;
        answer3.innerText += `In Tragedy   `;
        answer4.innerText += `Not my people  `;
        correct_answer = 1;
    }
    if (randomQuestion == 161) {
        question.innerText = `And it shall come to pass at that day, that I will break the bow of Israel in the valley of ______  `;
        answer1.innerText += `Hebron   `;
        answer2.innerText += `Jezreel  `;
        answer3.innerText += `Beersheba   `;
        answer4.innerText += `Dan  `;
        correct_answer = 2;
    }
    if (randomQuestion == 162) {
        question.innerText = `What was the name of Hosea's wife?  `;
        answer1.innerText += `Selah   `;
        answer2.innerText += `Hulda  `;
        answer3.innerText += `Jemimah   `;
        answer4.innerText += `Gomer  `;
        correct_answer = 4;
    }
    if (randomQuestion == 163) {
        question.innerText = `What was the name of Gomer's father?  `;
        answer1.innerText += `Keziah   `;
        answer2.innerText += `Atarah  `;
        answer3.innerText += `Diblaim   `;
        answer4.innerText += `Reuel  `;
        correct_answer = 3;
    }
    if (randomQuestion == 164) {
        question.innerText = `Which of these was not a daughter of Job?  `;
        answer1.innerText += `Jerusha   `;
        answer2.innerText += `Keziah  `;
        answer3.innerText += `Keren-Happuch   `;
        answer4.innerText += `Jemimah  `;
        correct_answer = 4;
    }
    if (randomQuestion == 165) {
        question.innerText = `What does the name Peleg mean?  `;
        answer1.innerText += `combined   `;
        answer2.innerText += `division   `;
        answer3.innerText += `neutral   `;
        answer4.innerText += `destruction  `;
        correct_answer = 2;
    }
    if (randomQuestion == 166) {
        question.innerText = `What was the name of David's mighty warrior that killed a lion in a pit on a snowy day?  `;
        answer1.innerText += `Benaiah   `;
        answer2.innerText += `Asahel   `;
        answer3.innerText += `Shammah   `;
        answer4.innerText += `Benjamin  `;
        correct_answer = 1;
    }
    if (randomQuestion == 167) {
        question.innerText = `What was the name of Benaiah's father  `;
        answer1.innerText += `Dodo   `;
        answer2.innerText += `Shammoth   `;
        answer3.innerText += `Abiel   `;
        answer4.innerText += `Jehoiada  `;
        correct_answer = 4;
    }
    if (randomQuestion == 168) {
        question.innerText = `And he killed an Egyptian, a man of great height, _____ cubits tall  `;
        answer1.innerText += `three   `;
        answer2.innerText += `four   `;
        answer3.innerText += `five   `;
        answer4.innerText += `six  `;
        correct_answer = 3;
    }
    if (randomQuestion == 169) {
        question.innerText = `In the Egyptian's hand there was a _____ like a weaver's beam  `;
        answer1.innerText += `bow   `;
        answer2.innerText += `club   `;
        answer3.innerText += `sword   `;
        answer4.innerText += `spear  `;
        correct_answer = 4;
    }
    if (randomQuestion == 170) {
        question.innerText = `Now three of the thirty chief men went down to the rock to David, into the cave of _______  `;
        answer1.innerText += `Machpelah   `;
        answer2.innerText += `Adullam   `;
        answer3.innerText += `Makkedah    `;
        answer4.innerText += `Obadiah  `;
        correct_answer = 2;
    }
    if (randomQuestion == 171) {
        question.innerText = `Who was the armor bearer of Joab the son of Zeruiah?  `;
        answer1.innerText += `Naharai the Beerothite   `;
        answer2.innerText += `Zelek the Ammonite   `;
        answer3.innerText += `Ira the Ithrite    `;
        answer4.innerText += `Uriah the Hittite  `;
        correct_answer = 1;
    }
    if (randomQuestion == 172) {
        question.innerText = `What was the name of Jediael's brother?  `;
        answer1.innerText += `Jaasiel the Mezobaite   `;
        answer2.innerText += `Ithmah the Moabite   `;
        answer3.innerText += `Joha the Tizite    `;
        answer4.innerText += `Eliel the Mahavite  `;
        correct_answer = 3;
    }
    if (randomQuestion == 173) {
        question.innerText = `What was the name of Jacob's firstborn?  `;
        answer1.innerText += `Reuben   `;
        answer2.innerText += `Naphtali   `;
        answer3.innerText += `Levi    `;
        answer4.innerText += `Simeon  `;
        correct_answer = 1;
    }
    if (randomQuestion == 174) {
        question.innerText = `What was the name of Jacob's second child?  `;
        answer1.innerText += `Reuben   `;
        answer2.innerText += `Levi   `;
        answer3.innerText += `Simeon    `;
        answer4.innerText += `Benjamin  `;
        correct_answer = 3;
    }
    if (randomQuestion == 175) {
        question.innerText = `What was the name of Jacob's third child?  `;
        answer1.innerText += `Asher   `;
        answer2.innerText += `Levi   `;
        answer3.innerText += `Simeon    `;
        answer4.innerText += `Dinah  `;
        correct_answer = 2;
    }
    if (randomQuestion == 176) {
        question.innerText = `What was the name of Jacob's fourth child?  `;
        answer1.innerText += `Judah   `;
        answer2.innerText += `Levi   `;
        answer3.innerText += `Reuben    `;
        answer4.innerText += `Gad  `;
        correct_answer = 1;
    }
    if (randomQuestion == 177) {
        question.innerText = `What was the name of Jacob's fifth child?  `;
        answer1.innerText += `Judah   `;
        answer2.innerText += `Gad   `;
        answer3.innerText += `Naphtali    `;
        answer4.innerText += `Dan  `;
        correct_answer = 4;
    }
    if (randomQuestion == 178) {
        question.innerText = `What was the name of Jacob's sixth child?  `;
        answer1.innerText += `Issachar   `;
        answer2.innerText += `Joseph   `;
        answer3.innerText += `Dan    `;
        answer4.innerText += `Naphtali  `;
        correct_answer = 4;
    }
    if (randomQuestion == 179) {
        question.innerText = `What was the name of Jacob's seventh child?  `;
        answer1.innerText += `Dinah   `;
        answer2.innerText += `Reuben   `;
        answer3.innerText += `Gad    `;
        answer4.innerText += `Benjamin  `;
        correct_answer = 3;
    }
    if (randomQuestion == 180) {
        question.innerText = `What was the name of Jacob's eighth child?  `;
        answer1.innerText += `Judah   `;
        answer2.innerText += `Levi   `;
        answer3.innerText += `Asher    `;
        answer4.innerText += `Dinah  `;
        correct_answer = 3;
    }
    if (randomQuestion == 181) {
        question.innerText = `What was the name of Jacob's ninth child?  `;
        answer1.innerText += `Zebulun   `;
        answer2.innerText += `Issachar   `;
        answer3.innerText += `Judah    `;
        answer4.innerText += `Benjamin  `;
        correct_answer = 2;
    }
    if (randomQuestion == 182) {
        question.innerText = `What was the name of Jacob's tenth child?  `;
        answer1.innerText += `Zebulun   `;
        answer2.innerText += `Simeon   `;
        answer3.innerText += `Joseph    `;
        answer4.innerText += `Dinah  `;
        correct_answer = 1;
    }
    if (randomQuestion == 183) {
        question.innerText = `What was the name of Jacob's eleventh child?  `;
        answer1.innerText += `Dinah   `;
        answer2.innerText += `Dan   `;
        answer3.innerText += `Naphtali    `;
        answer4.innerText += `Joseph  `;
        correct_answer = 1;
    }
    if (randomQuestion == 184) {
        question.innerText = `What was the name of Jacob's twelfth child?  `;
        answer1.innerText += `Asher   `;
        answer2.innerText += `Joseph   `;
        answer3.innerText += `Benjamin    `;
        answer4.innerText += `Dinah  `;
        correct_answer = 2;
    }
    if (randomQuestion == 185) {
        question.innerText = `What was the name of Jacob's thirteenth child?  `;
        answer1.innerText += `Asher   `;
        answer2.innerText += `Joseph   `;
        answer3.innerText += `Benjamin    `;
        answer4.innerText += `Dinah  `;
        correct_answer = 3;
    }
    if (randomQuestion == 186) {
        question.innerText = `What was the name of Rebekah's nurse?  `;
        answer1.innerText += `Bilhah   `;
        answer2.innerText += `Zilpah   `;
        answer3.innerText += `Leah    `;
        answer4.innerText += `Deborah  `;
        correct_answer = 4;
    }
    if (randomQuestion == 187) {
        question.innerText = `Which people lived in similar time periods?  `;
        answer1.innerText += `Daniel and Jeremiah   `;
        answer2.innerText += `Saul and Gamaliel   `;
        answer3.innerText += `Abishai and Elihu    `;
        answer4.innerText += `Ezra and Tychicus  `;
        correct_answer = 1;
    }
    if (randomQuestion == 188) {
        question.innerText = `Where did Paul leave his cloak?  `;
        answer1.innerText += `in Miletus   `;
        answer2.innerText += `in Ephesus   `;
        answer3.innerText += `in Dalmatia    `;
        answer4.innerText += `in Troas  `;
        correct_answer = 4;
    }
    if (randomQuestion == 189) {
        question.innerText = `Who wrote most of the Psalms in the Bible?  `;
        answer1.innerText += `Solomon   `;
        answer2.innerText += `Asaph   `;
        answer3.innerText += `the sons of Korah    `;
        answer4.innerText += `David  `;
        correct_answer = 4;
    }
    if (randomQuestion == 190) {
        question.innerText = `What was the name of the crippled man that was a relative of Saul?  `;
        answer1.innerText += `Ishvi   `;
        answer2.innerText += `Mephibosheth   `;
        answer3.innerText += `Malchishua    `;
        answer4.innerText += `Ishbosheth   `;
        correct_answer = 2;
    }
    if (randomQuestion == 191) {
        question.innerText = `And Abner the son of Ner, and the servants of Ishbosheth the son of Saul, went out from _________ to Gibeon.  `;
        answer1.innerText += `Mahanaim   `;
        answer2.innerText += `Kedesh   `;
        answer3.innerText += `Korazim    `;
        answer4.innerText += `Rai   `;
        correct_answer = 1;
    }
    if (randomQuestion == 192) {
        question.innerText = `And the time that David was king in Hebron over the house of Judah was _____________ .  `;
        answer1.innerText += `2 years and ten months   `;
        answer2.innerText += `seven years and six months   `;
        answer3.innerText += `twenty two years and one month    `;
        answer4.innerText += `thirty three years`;
        correct_answer = 2;
    }
    if (randomQuestion == 193) {
        question.innerText = `David was thirty years old when he began to reign... in Jerusalem he reigned ________________ over all Israel and Judah.  `;
        answer1.innerText += `2 years and ten months   `;
        answer2.innerText += `seven years and six months   `;
        answer3.innerText += `twenty two years and one month    `;
        answer4.innerText += `thirty three years`;
        correct_answer = 4;
    }
    if (randomQuestion == 194) {
        question.innerText = `How old was David when he began to reign as king?  `;
        answer1.innerText += `13   `;
        answer2.innerText += `22   `;
        answer3.innerText += `30    `;
        answer4.innerText += `40`;
        correct_answer = 3;
    }
    if (randomQuestion == 195) {
        question.innerText = `What was the name of the man that kept cursing David, when he, his acquaintances, and army fled his kingdom?  `;
        answer1.innerText += `Doeg the Edomite   `;
        answer2.innerText += `Sheba   `;
        answer3.innerText += `Shimei    `;
        answer4.innerText += `Eliahba`;
        correct_answer = 3;
    }
    if (randomQuestion == 196) {
        question.innerText = `What was the name of the wise man whom David asked God to make his advice sound foolish?  `;
        answer1.innerText += `Zadok   `;
        answer2.innerText += `Abiathar   `;
        answer3.innerText += `Hushai    `;
        answer4.innerText += `Ahithophel   `;
        correct_answer = 4;
    }
    if (randomQuestion == 197) {
        question.innerText = `What was the name of Caleb's father?  `;
        answer1.innerText += `Othniel   `;
        answer2.innerText += `Jephunneh   `;
        answer3.innerText += `Bidkar    `;
        answer4.innerText += `Tobiah   `;
        correct_answer = 2;
    }
    if (randomQuestion == 198) {
        question.innerText = `Shammua was the son of _________  `;
        answer1.innerText += `Zaccur   `;
        answer2.innerText += `Jephunneh   `;
        answer3.innerText += `Hori    `;
        answer4.innerText += `Joseph   `;
        correct_answer = 1;
    }
    if (randomQuestion == 199) {
        question.innerText = `Shaphat was the son of _________  `;
        answer1.innerText += `Zaccur   `;
        answer2.innerText += `Jephunneh   `;
        answer3.innerText += `Hori    `;
        answer4.innerText += `Joseph   `;
        correct_answer = 3;
    }
    if (randomQuestion == 200) {
        question.innerText = `Igal was the son of _________  `;
        answer1.innerText += `Zaccur   `;
        answer2.innerText += `Jephunneh   `;
        answer3.innerText += `Hori    `;
        answer4.innerText += `Joseph   `;
        correct_answer = 4;
    }
    if (randomQuestion == 201) {
        question.innerText = `Oshea was the son of _________  `;
        answer1.innerText += `Susi   `;
        answer2.innerText += `Sodi   `;
        answer3.innerText += `Raphu    `;
        answer4.innerText += `Nun   `;
        correct_answer = 4;
    }
    if (randomQuestion == 202) {
        question.innerText = `Palti was the son of _________  `;
        answer1.innerText += `Susi   `;
        answer2.innerText += `Sodi   `;
        answer3.innerText += `Raphu    `;
        answer4.innerText += `Nun   `;
        correct_answer = 3;
    }
    if (randomQuestion == 203) {
        question.innerText = `Gaddiel was the son of _________  `;
        answer1.innerText += `Susi   `;
        answer2.innerText += `Sodi   `;
        answer3.innerText += `Raphu    `;
        answer4.innerText += `Nun   `;
        correct_answer = 2;
    }
    if (randomQuestion == 204) {
        question.innerText = `Gaddi was the son of _________  `;
        answer1.innerText += `Susi   `;
        answer2.innerText += `Sodi   `;
        answer3.innerText += `Raphu    `;
        answer4.innerText += `Nun   `;
        correct_answer = 1;
    }
    if (randomQuestion == 205) {
        question.innerText = `Ammiel was the son of _________  `;
        answer1.innerText += `Vophsi   `;
        answer2.innerText += `Gemalli   `;
        answer3.innerText += `Michael    `;
        answer4.innerText += `Machi   `;
        correct_answer = 2;
    }
    if (randomQuestion == 206) {
        question.innerText = `Sethur was the son of _________  `;
        answer1.innerText += `Vophsi   `;
        answer2.innerText += `Gemalli   `;
        answer3.innerText += `Michael    `;
        answer4.innerText += `Machi   `;
        correct_answer = 3;
    }
    if (randomQuestion == 207) {
        question.innerText = `Nahbi was the son of _________  `;
        answer1.innerText += `Vophsi   `;
        answer2.innerText += `Gemalli   `;
        answer3.innerText += `Michael    `;
        answer4.innerText += `Machi   `;
        correct_answer = 1;
    }
    if (randomQuestion == 208) {
        question.innerText = `Geuel was the son of _________  `;
        answer1.innerText += `Vophsi   `;
        answer2.innerText += `Gemalli   `;
        answer3.innerText += `Michael    `;
        answer4.innerText += `Machi   `;
        correct_answer = 4;
    }
    if (randomQuestion == 209) {
        question.innerText = `And Moses called Oshea the son of Nun _________.  `;
        answer1.innerText += `Jehoshua   `;
        answer2.innerText += `Trophimus   `;
        answer3.innerText += `Baaseiah    `;
        answer4.innerText += `Malchiah   `;
        correct_answer = 1;
    }
    if (randomQuestion == 210) {
        question.innerText = `What was the name of on of Jacob's daughters?  `;
        answer1.innerText += `Cozbi   `;
        answer2.innerText += `Naphtali   `;
        answer3.innerText += `Zebulun    `;
        answer4.innerText += `Dinah   `;
        correct_answer = 4;
    }
    if (randomQuestion == 211) {
        question.innerText = `Which tribe was Moses of?  `;
        answer1.innerText += `Levi   `;
        answer2.innerText += `Judah   `;
        answer3.innerText += `Simeon    `;
        answer4.innerText += `Benjamin   `;
        correct_answer = 1;
    }
    if (randomQuestion == 212) {
        question.innerText = `Which of these people lived in similar time periods?  `;
        answer1.innerText += `Job and Moses   `;
        answer2.innerText += `Ezra and Nehemiah   `;
        answer3.innerText += `Elijah and Cyrus    `;
        answer4.innerText += `Saul and Daniel   `;
        correct_answer = 2;
    }
    if (randomQuestion == 213) {
        question.innerText = `How old was Joseph when he died  `;
        answer1.innerText += `90   `;
        answer2.innerText += `100   `;
        answer3.innerText += `110    `;
        answer4.innerText += `120   `;
        correct_answer = 3;
    }
    if (randomQuestion == 214) {
        question.innerText = `How many years did the Egyptians afflict the children of Israel for?  `;
        answer1.innerText += `100 years   `;
        answer2.innerText += `200 years   `;
        answer3.innerText += `300 years    `;
        answer4.innerText += `400 years   `;
        correct_answer = 4;
    }
    if (randomQuestion == 215) {
        question.innerText = `In which year did Chedorlaomer and Sodom confront each other in war?  `;
        answer1.innerText += `the twelfth year   `;
        answer2.innerText += `the thirteenth year   `;
        answer3.innerText += `the fourteenth year    `;
        answer4.innerText += `the fifteenth year   `;
        correct_answer = 3;
    }
    if (randomQuestion == 216) {
        question.innerText = `What type of pits did the Valley of Siddim have?  `;
        answer1.innerText += `asphalt pits   `;
        answer2.innerText += `stone pits   `;
        answer3.innerText += `refuse pits    `;
        answer4.innerText += `sinkholes   `;
        correct_answer = 1;
    }
    if (randomQuestion == 217) {
        question.innerText = `Did Sodom and Gomorrah win the war against Chedorlaomer?  `;
        answer1.innerText += `Yes   `;
        answer2.innerText += `No   `;
        answer3.innerText += `Partially    `;
        answer4.innerText += `they didn't have a war   `;
        correct_answer = 2;
    }
    if (randomQuestion == 218) {
        question.innerText = `How many trained servants did Abraham have born in his own house which he armed for war?  `;
        answer1.innerText += `37   `;
        answer2.innerText += `126   `;
        answer3.innerText += `216    `;
        answer4.innerText += `318   `;
        correct_answer = 4;
    }
    if (randomQuestion == 219) {
        question.innerText = `How far did Abraham and his trained servants pursue Chedorlaomer?  `;
        answer1.innerText += `up to Gerar   `;
        answer2.innerText += `up to Shechem   `;
        answer3.innerText += `up to Dan    `;
        answer4.innerText += `up to Beersheba   `;
        correct_answer = 3;
    }
    if (randomQuestion == 220) {
        question.innerText = `In which place did Jesus meet the madman?  `;
        answer1.innerText += `Gadarenes   `;
        answer2.innerText += `Capernaum   `;
        answer3.innerText += `Jezreel    `;
        answer4.innerText += `Ramoth Gilead   `;
        correct_answer = 1;
    }
    if (randomQuestion == 221) {
        question.innerText = `However this kind does not go out except by prayer and _______  `;
        answer1.innerText += `fasting   `;
        answer2.innerText += `holy living   `;
        answer3.innerText += `good works    `;
        answer4.innerText += `the Word of God   `;
        correct_answer = 1;
    }
    if (randomQuestion == 222) {
        question.innerText = `In Matthew 10, which animal is referred to as harmless?  `;
        answer1.innerText += `a lamb   `;
        answer2.innerText += `a pigeon   `;
        answer3.innerText += `a dove    `;
        answer4.innerText += `a sparrow   `;
        correct_answer = 3;
    }
    if (randomQuestion == 223) {
        question.innerText = `To whom did Jesus send his disciples to preach to?  `;
        answer1.innerText += `the Gentiles   `;
        answer2.innerText += `the Israelites   `;
        answer3.innerText += `the Samaritans    `;
        answer4.innerText += `the Romans   `;
        correct_answer = 2;
    }
    if (randomQuestion == 224) {
        question.innerText = `Freely you have received, freely give  `;
        answer1.innerText += `Matthew 10:8   `;
        answer2.innerText += `Matthew 10:23   `;
        answer3.innerText += `Luke 10:8    `;
        answer4.innerText += `Luke 10:23   `;
        correct_answer = 1;
    }
    if (randomQuestion == 225) {
        question.innerText = `What was Lebbaeus' surname?  `;
        answer1.innerText += `Thomas   `;
        answer2.innerText += `Bartholomew   `;
        answer3.innerText += `Thaddaeus    `;
        answer4.innerText += `Boanerges   `;
        correct_answer = 3;
    }
    if (randomQuestion == 226) {
        question.innerText = `What does the name "Boanerges" mean?  `;
        answer1.innerText += `Our Provider   `;
        answer2.innerText += `Our Healer   `;
        answer3.innerText += `Sons of Light    `;
        answer4.innerText += `Sons of Thunder   `;
        correct_answer = 4;
    }
    if (randomQuestion == 227) {
        question.innerText = `How much denarii did the Samaritan give to the innkeeper?  `;
        answer1.innerText += `one denarii   `;
        answer2.innerText += `two denarii   `;
        answer3.innerText += `three denarii    `;
        answer4.innerText += `four denarii   `;
        correct_answer = 2;
    }
    if (randomQuestion == 228) {
        question.innerText = `A man went down from Jerusalem to Jericho and was robbed and beaten by thieves but who helped him?  `;
        answer1.innerText += `A Sadducee   `;
        answer2.innerText += `A Pharisee   `;
        answer3.innerText += `A Levite    `;
        answer4.innerText += `A Samaritan   `;
        correct_answer = 4;
    }
    if (randomQuestion == 229) {
        question.innerText = `How many virgins awaited the master's coming in Jesus' parable?  `;
        answer1.innerText += `two   `;
        answer2.innerText += `five   `;
        answer3.innerText += `seven    `;
        answer4.innerText += `ten   `;
        correct_answer = 4;
    }
    if (randomQuestion == 230) {
        question.innerText = `How many shekels of silver did Micah's mother place a curse on?  `;
        answer1.innerText += `60 shekels   `;
        answer2.innerText += `769 shekels   `;
        answer3.innerText += `1100 shekels    `;
        answer4.innerText += `2800 shekels   `;
        correct_answer = 3;
    }
    if (randomQuestion == 231) {
        question.innerText = `The poor man is hated even by his own ____________  `;
        answer1.innerText += `children   `;
        answer2.innerText += `enemies   `;
        answer3.innerText += `neighbor    `;
        answer4.innerText += `friends   `;
        correct_answer = 3;
    }
    if (randomQuestion == 232) {
        question.innerText = `A true witness delivers ________, But a deceitful witness speaks lies  `;
        answer1.innerText += `souls   `;
        answer2.innerText += `truth   `;
        answer3.innerText += `help    `;
        answer4.innerText += `love   `;
        correct_answer = 1;
    }
    if (randomQuestion == 233) {
        question.innerText = `He who is slow to wrath has great __________, But he who is impulsive exalts folly  `;
        answer1.innerText += `temperament   `;
        answer2.innerText += `control   `;
        answer3.innerText += `patience    `;
        answer4.innerText += `understanding   `;
        correct_answer = 4;
    }
    if (randomQuestion == 234) {
        question.innerText = `All these ___________ took with the captives who were brought from Babylon to Jerusalem  `;
        answer1.innerText += `Zerubbabel   `;
        answer2.innerText += `Sheshbazzar   `;
        answer3.innerText += `Sennacherib    `;
        answer4.innerText += `Shimshai   `;
        correct_answer = 2;
    }
    if (randomQuestion == 235) {
        question.innerText = `In the reign of __________, in the beginning of his reign, they wrote an accusation against the inhabitants of Judah and Jerusalem  `;
        answer1.innerText += `Ahasuerus   `;
        answer2.innerText += `Artaxerxes   `;
        answer3.innerText += `Osnapper    `;
        answer4.innerText += `Tattenai   `;
        correct_answer = 1;
    }
    if (randomQuestion == 236) {
        question.innerText = `In which year of Jehoiakim's reign did King Nebuchadnezzar beseige Jerusalem?  `;
        answer1.innerText += `his first year   `;
        answer2.innerText += `his second year   `;
        answer3.innerText += `his third year    `;
        answer4.innerText += `his fourth year   `;
        correct_answer = 3;
    }
    if (randomQuestion == 237) {
        question.innerText = `In which land did King Nebuchadnezzar put the treasure of Jerusalem in?  `;
        answer1.innerText += `Babel   `;
        answer2.innerText += `Shinar   `;
        answer3.innerText += `Ur of the Chaldeans    `;
        answer4.innerText += `Pekod   `;
        correct_answer = 2;
    }
    if (randomQuestion == 238) {
        question.innerText = `Who was the master of the eunuchs in the book of Daniel?  `;
        answer1.innerText += `Arioch   `;
        answer2.innerText += `Belshazzar   `;
        answer3.innerText += `Belteshazzar    `;
        answer4.innerText += `Ashpenaz   `;
        correct_answer = 4;
    }
    if (randomQuestion == 239) {
        question.innerText = `What was the first church in Asia that Jesus sent a message to in Revelation?  `;
        answer1.innerText += `Laodicea   `;
        answer2.innerText += `Smyrna   `;
        answer3.innerText += `Ephesus    `;
        answer4.innerText += `Pergamos   `;
        correct_answer = 3;
    }
    if (randomQuestion == 240) {
        question.innerText = `What was the second church in Asia that Jesus sent a message to in Revelation?  `;
        answer1.innerText += `Smyrna   `;
        answer2.innerText += `Sardis   `;
        answer3.innerText += `Laodicea    `;
        answer4.innerText += `Pergamos   `;
        correct_answer = 1;
    }
    if (randomQuestion == 241) {
        question.innerText = `What was the third church in Asia that Jesus sent a message to in Revelation?  `;
        answer1.innerText += `Thyatira   `;
        answer2.innerText += `Ephesus   `;
        answer3.innerText += `Laodicea    `;
        answer4.innerText += `Pergamos   `;
        correct_answer = 4;
    }
    if (randomQuestion == 242) {
        question.innerText = `What was the fourth church in Asia that Jesus sent a message to in Revelation?  `;
        answer1.innerText += `Smyrna   `;
        answer2.innerText += `Thyatira   `;
        answer3.innerText += `Laodicea    `;
        answer4.innerText += `Pergamos   `;
        correct_answer = 2;
    }
    if (randomQuestion == 243) {
        question.innerText = `What was the fifth church in Asia that Jesus sent a message to in Revelation?  `;
        answer1.innerText += `Sardis   `;
        answer2.innerText += `Laodicea   `;
        answer3.innerText += `Thyatira    `;
        answer4.innerText += `Philadelphia   `;
        correct_answer = 1;
    }
    if (randomQuestion == 244) {
        question.innerText = `What was the sixth church in Asia that Jesus sent a message to in Revelation?  `;
        answer1.innerText += `Philadelphia   `;
        answer2.innerText += `Thyatira   `;
        answer3.innerText += `Pergamos    `;
        answer4.innerText += `Sardis   `;
        correct_answer = 1;
    }
    if (randomQuestion == 245) {
        question.innerText = `What was the seventh church in Asia that Jesus sent a message to in Revelation?  `;
        answer1.innerText += `Philadelphia   `;
        answer2.innerText += `Sardis   `;
        answer3.innerText += `Laodicea    `;
        answer4.innerText += `Thyatira   `;
        correct_answer = 3;
    }
    if (randomQuestion == 246) {
        question.innerText = `What was the name of Jehu's father?  `;
        answer1.innerText += `Jehoram   `;
        answer2.innerText += `Nimshi   `;
        answer3.innerText += `Jehoiada    `;
        answer4.innerText += `Amaziah   `;
        correct_answer = 2;
    }
    if (randomQuestion == 247) {
        question.innerText = `How did Jehoram of Judah die?  `;
        answer1.innerText += `he was killed in battle   `;
        answer2.innerText += `he was shot with an arrow   `;
        answer3.innerText += `his intestines came out    `;
        answer4.innerText += `he fell through the lattice of his upper room   `;
        correct_answer = 3;
    }
    if (randomQuestion == 248) {
        question.innerText = `How did Ahaziah of Judah die?  `;
        answer1.innerText += `he was killed in battle   `;
        answer2.innerText += `he was shot with an arrow   `;
        answer3.innerText += `his intestines came out    `;
        answer4.innerText += `he fell through the lattice of his upper room   `;
        correct_answer = 2;
    }
    if (randomQuestion == 249) {
        question.innerText = `How did Jehoram of Israel die?  `;
        answer1.innerText += `he was killed in battle   `;
        answer2.innerText += `he was shot with an arrow   `;
        answer3.innerText += `his intestines came out    `;
        answer4.innerText += `he fell through the lattice of his upper room   `;
        correct_answer = 2;
    }
    if (randomQuestion == 250) {
        question.innerText = `How did Ahaziah of Israel die?  `;
        answer1.innerText += `he was killed in battle   `;
        answer2.innerText += `he was shot with an arrow   `;
        answer3.innerText += `his intestines came out    `;
        answer4.innerText += `he fell through the lattice of his upper room   `;
        correct_answer = 4;
    }
    if (randomQuestion == 251) {
        question.innerText = `But the Jews who were at _____________ assembled together on the thirteenth day  `;
        answer1.innerText += `Aridatha   `;
        answer2.innerText += `Parshandatha   `;
        answer3.innerText += `Shushan    `;
        answer4.innerText += `Vajezatha   `;
        correct_answer = 3;
    }
    if (randomQuestion == 252) {
        question.innerText = `Woe to those who devise iniquity, And work out evil on their ______  `;
        answer1.innerText += `beds   `;
        answer2.innerText += `feet   `;
        answer3.innerText += `fields    `;
        answer4.innerText += `way   `;
        correct_answer = 1;
    }

}

function level_3_Questions () {
    /* Level 3 is hard because you have to tell Bible.io how many verses are in a specific 
    chapter from the Bible */
    if (randomQuestion == 1) {
        question.innerText = `How many verses are in Genesis Chapter 1? `;
        answer1.innerText += `25 `;
        answer2.innerText += `31 `;
        answer3.innerText += `36 `;
        answer4.innerText += `42 `;
        correct_answer = 2;
    }
    if (randomQuestion == 2) {
        question.innerText = `How many verses are in Genesis Chapter 2? `;
        answer1.innerText += `25 `;
        answer2.innerText += `31 `;
        answer3.innerText += `36 `;
        answer4.innerText += `42 `;
        correct_answer = 1;
    }
    if (randomQuestion == 3) {
        question.innerText = `How many verses are in Genesis Chapter 3? `;
        answer1.innerText += `18 `;
        answer2.innerText += `21 `;
        answer3.innerText += `24 `;
        answer4.innerText += `27 `;
        correct_answer = 2;
    }
    if (randomQuestion == 4) {
        question.innerText = `How many verses are in Genesis Chapter 4? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 4;
    }
    if (randomQuestion == 5) {
        question.innerText = `How many verses are in Genesis Chapter 5? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 1;
    }
    if (randomQuestion == 6) {
        question.innerText = `How many verses are in Genesis Chapter 6? `;
        answer1.innerText += `18 `;
        answer2.innerText += `22 `;
        answer3.innerText += `26 `;
        answer4.innerText += `30 `;
        correct_answer = 2;
    }
    if (randomQuestion == 7) {
        question.innerText = `How many verses are in Genesis Chapter 7? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 3;
    }
    if (randomQuestion == 8) {
        question.innerText = `How many verses are in Genesis Chapter 8? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 2;
    }
    if (randomQuestion == 9) {
        question.innerText = `How many verses are in Genesis Chapter 9? `;
        answer1.innerText += `20 `;
        answer2.innerText += `23 `;
        answer3.innerText += `26 `;
        answer4.innerText += `29 `;
        correct_answer = 4;
    }
    if (randomQuestion == 10) {
        question.innerText = `How many verses are in Genesis Chapter 10? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 1;
    }
    if (randomQuestion == 11) {
        question.innerText = `How many verses are in Genesis Chapter 11? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 1;
    }
    if (randomQuestion == 12) {
        question.innerText = `How many verses are in Genesis Chapter 12? `;
        answer1.innerText += `18 `;
        answer2.innerText += `20 `;
        answer3.innerText += `22 `;
        answer4.innerText += `24 `;
        correct_answer = 2;
    }
    if (randomQuestion == 13) {
        question.innerText = `How many verses are in Genesis Chapter 13? `;
        answer1.innerText += `14 `;
        answer2.innerText += `16 `;
        answer3.innerText += `18 `;
        answer4.innerText += `20 `;
        correct_answer = 3;
    }
    if (randomQuestion == 14) {
        question.innerText = `How many verses are in Genesis Chapter 14? `;
        answer1.innerText += `15 `;
        answer2.innerText += `18 `;
        answer3.innerText += `21 `;
        answer4.innerText += `24 `;
        correct_answer = 4;
    }
    if (randomQuestion == 15) {
        question.innerText = `How many verses are in Genesis Chapter 15? `;
        answer1.innerText += `21 `;
        answer2.innerText += `23 `;
        answer3.innerText += `25 `;
        answer4.innerText += `27 `;
        correct_answer = 1;
    }
    if (randomQuestion == 16) {
        question.innerText = `How many verses are in Genesis Chapter 16? `;
        answer1.innerText += `14 `;
        answer2.innerText += `16 `;
        answer3.innerText += `18 `;
        answer4.innerText += `20 `;
        correct_answer = 2;
    }
    if (randomQuestion == 17) {
        question.innerText = `How many verses are in Genesis Chapter 17? `;
        answer1.innerText += `21 `;
        answer2.innerText += `24 `;
        answer3.innerText += `27 `;
        answer4.innerText += `30 `;
        correct_answer = 3;
    }
    if (randomQuestion == 18) {
        question.innerText = `How many verses are in Genesis Chapter 18? `;
        answer1.innerText += `24 `;
        answer2.innerText += `27 `;
        answer3.innerText += `30 `;
        answer4.innerText += `33 `;
        correct_answer = 4;
    }
    if (randomQuestion == 19) {
        question.innerText = `How many verses are in Genesis Chapter 19? `;
        answer1.innerText += `38 `;
        answer2.innerText += `40 `;
        answer3.innerText += `42 `;
        answer4.innerText += `44 `;
        correct_answer = 1;
    }
    if (randomQuestion == 20) {
        question.innerText = `How many verses are in Genesis Chapter 20? `;
        answer1.innerText += `16 `;
        answer2.innerText += `18 `;
        answer3.innerText += `20 `;
        answer4.innerText += `22 `;
        correct_answer = 2;
    }
    if (randomQuestion == 21) {
        question.innerText = `How many verses are in Genesis Chapter 21? `;
        answer1.innerText += `28 `;
        answer2.innerText += `31 `;
        answer3.innerText += `34 `;
        answer4.innerText += `37 `;
        correct_answer = 3;
    }
    if (randomQuestion == 22) {
        question.innerText = `How many verses are in Genesis Chapter 22? `;
        answer1.innerText += `15 `;
        answer2.innerText += `18 `;
        answer3.innerText += `21 `;
        answer4.innerText += `24 `;
        correct_answer = 4;
    }
    if (randomQuestion == 23) {
        question.innerText = `How many verses are in Genesis Chapter 23? `;
        answer1.innerText += `20 `;
        answer2.innerText += `23 `;
        answer3.innerText += `26 `;
        answer4.innerText += `29 `;
        correct_answer = 1;
    }
    if (randomQuestion == 24) {
        question.innerText = `How many verses are in Genesis Chapter 24? `;
        answer1.innerText += `64 `;
        answer2.innerText += `67 `;
        answer3.innerText += `70 `;
        answer4.innerText += `73 `;
        correct_answer = 2;
    }
    if (randomQuestion == 25) {
        question.innerText = `How many verses are in Genesis Chapter 25? `;
        answer1.innerText += `14 `;
        answer2.innerText += `24 `;
        answer3.innerText += `34 `;
        answer4.innerText += `44 `;
        correct_answer = 3;
    }
    if (randomQuestion == 26) {
        question.innerText = `How many verses are in Genesis Chapter 26? `;
        answer1.innerText += `26 `;
        answer2.innerText += `29 `;
        answer3.innerText += `32 `;
        answer4.innerText += `35 `;
        correct_answer = 4;
    }
    if (randomQuestion == 27) {
        question.innerText = `How many verses are in Genesis Chapter 27? `;
        answer1.innerText += `46 `;
        answer2.innerText += `51 `;
        answer3.innerText += `56 `;
        answer4.innerText += `61 `;
        correct_answer = 1;
    }
    if (randomQuestion == 28) {
        question.innerText = `How many verses are in Genesis Chapter 28? `;
        answer1.innerText += `19 `;
        answer2.innerText += `22 `;
        answer3.innerText += `25 `;
        answer4.innerText += `28 `;
        correct_answer = 2;
    }
    if (randomQuestion == 29) {
        question.innerText = `How many verses are in Genesis Chapter 29? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 3;
    }
    if (randomQuestion == 30) {
        question.innerText = `How many verses are in Genesis Chapter 30? `;
        answer1.innerText += `34 `;
        answer2.innerText += `37 `;
        answer3.innerText += `40 `;
        answer4.innerText += `43 `;
        correct_answer = 4;
    }
    if (randomQuestion == 31) {
        question.innerText = `How many verses are in Genesis Chapter 31? `;
        answer1.innerText += `55 `;
        answer2.innerText += `65 `;
        answer3.innerText += `75 `;
        answer4.innerText += `85 `;
        correct_answer = 1;
    }
    if (randomQuestion == 32) {
        question.innerText = `How many verses are in Genesis Chapter 32? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 2;
    }
    if (randomQuestion == 33) {
        question.innerText = `How many verses are in Genesis Chapter 33? `;
        answer1.innerText += `14 `;
        answer2.innerText += `17 `;
        answer3.innerText += `20 `;
        answer4.innerText += `23 `;
        correct_answer = 3;
    }
    if (randomQuestion == 34) {
        question.innerText = `How many verses are in Genesis Chapter 34? `;
        answer1.innerText += `22 `;
        answer2.innerText += `25 `;
        answer3.innerText += `28 `;
        answer4.innerText += `31 `;
        correct_answer = 4;
    }
    if (randomQuestion == 35) {
        question.innerText = `How many verses are in Genesis Chapter 35? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 1;
    }
    if (randomQuestion == 36) {
        question.innerText = `How many verses are in Genesis Chapter 36? `;
        answer1.innerText += `40 `;
        answer2.innerText += `43 `;
        answer3.innerText += `46 `;
        answer4.innerText += `49 `;
        correct_answer = 2;
    }
    if (randomQuestion == 37) {
        question.innerText = `How many verses are in Genesis Chapter 37? `;
        answer1.innerText += `30 `;
        answer2.innerText += `33 `;
        answer3.innerText += `36 `;
        answer4.innerText += `39 `;
        correct_answer = 3;
    }
    if (randomQuestion == 38) {
        question.innerText = `How many verses are in Genesis Chapter 38? `;
        answer1.innerText += `21 `;
        answer2.innerText += `24 `;
        answer3.innerText += `27 `;
        answer4.innerText += `30 `;
        correct_answer = 4;
    }
    if (randomQuestion == 39) {
        question.innerText = `How many verses are in Genesis Chapter 39? `;
        answer1.innerText += `23 `;
        answer2.innerText += `26 `;
        answer3.innerText += `29 `;
        answer4.innerText += `32 `;
        correct_answer = 1;
    }
    if (randomQuestion == 40) {
        question.innerText = `How many verses are in Genesis Chapter 40? `;
        answer1.innerText += `23 `;
        answer2.innerText += `26 `;
        answer3.innerText += `29 `;
        answer4.innerText += `32 `;
        correct_answer = 1;
    }
    if (randomQuestion == 41) {
        question.innerText = `How many verses are in Genesis Chapter 41? `;
        answer1.innerText += `54 `;
        answer2.innerText += `57 `;
        answer3.innerText += `60 `;
        answer4.innerText += `63 `;
        correct_answer = 2;
    }
    if (randomQuestion == 42) {
        question.innerText = `How many verses are in Genesis Chapter 42? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 3;
    }
    if (randomQuestion == 43) {
        question.innerText = `How many verses are in Genesis Chapter 43? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 4;
    }
    if (randomQuestion == 44) {
        question.innerText = `How many verses are in Genesis Chapter 44? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 4;
    }
    if (randomQuestion == 45) {
        question.innerText = `How many verses are in Genesis Chapter 45? `;
        answer1.innerText += `28 `;
        answer2.innerText += `31 `;
        answer3.innerText += `34 `;
        answer4.innerText += `37 `;
        correct_answer = 1;
    }
    if (randomQuestion == 46) {
        question.innerText = `How many verses are in Genesis Chapter 46? `;
        answer1.innerText += `31 `;
        answer2.innerText += `34 `;
        answer3.innerText += `37 `;
        answer4.innerText += `40 `;
        correct_answer = 2;
    }
    if (randomQuestion == 47) {
        question.innerText = `How many verses are in Genesis Chapter 47? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 3;
    }
    if (randomQuestion == 48) {
        question.innerText = `How many verses are in Genesis Chapter 48? `;
        answer1.innerText += `13 `;
        answer2.innerText += `16 `;
        answer3.innerText += `19 `;
        answer4.innerText += `22 `;
        correct_answer = 4;
    }
    if (randomQuestion == 49) {
        question.innerText = `How many verses are in Genesis Chapter 49? `;
        answer1.innerText += `33 `;
        answer2.innerText += `36 `;
        answer3.innerText += `39 `;
        answer4.innerText += `42 `;
        correct_answer = 1;
    }
    if (randomQuestion == 50) {
        question.innerText = `How many verses are in Genesis Chapter 50? `;
        answer1.innerText += `23 `;
        answer2.innerText += `26 `;
        answer3.innerText += `29 `;
        answer4.innerText += `32 `;
        correct_answer = 2;
    }
    if (randomQuestion == 51) {
        question.innerText = `How many chapters are there in the book of Genesis? `;
        answer1.innerText += `48 `;
        answer2.innerText += `49 `;
        answer3.innerText += `50 `;
        answer4.innerText += `51 `;
        correct_answer = 3;
    }
    if (randomQuestion == 52) {
        question.innerText = `How many verses are in Exodus 1? `;
        answer1.innerText += `13 `;
        answer2.innerText += `16 `;
        answer3.innerText += `19 `;
        answer4.innerText += `22 `;
        correct_answer = 4;
    }
    if (randomQuestion == 53) {
        question.innerText = `How many verses are in Exodus 2? `;
        answer1.innerText += `25 `;
        answer2.innerText += `27 `;
        answer3.innerText += `29 `;
        answer4.innerText += `31 `;
        correct_answer = 1;
    }
    if (randomQuestion == 54) {
        question.innerText = `How many verses are in Exodus 3? `;
        answer1.innerText += `20 `;
        answer2.innerText += `22 `;
        answer3.innerText += `24 `;
        answer4.innerText += `26 `;
        correct_answer = 2;
    }
    if (randomQuestion == 55) {
        question.innerText = `How many verses are in Exodus 4? `;
        answer1.innerText += `25 `;
        answer2.innerText += `28 `;
        answer3.innerText += `31 `;
        answer4.innerText += `34 `;
        correct_answer = 3;
    }
    if (randomQuestion == 56) {
        question.innerText = `How many verses are in Exodus 5? `;
        answer1.innerText += `17 `;
        answer2.innerText += `19 `;
        answer3.innerText += `21 `;
        answer4.innerText += `23 `;
        correct_answer = 4;
    }
    if (randomQuestion == 57) {
        question.innerText = `How many verses are in Exodus 6? `;
        answer1.innerText += `30 `;
        answer2.innerText += `33 `;
        answer3.innerText += `36 `;
        answer4.innerText += `39 `;
        correct_answer = 1;
    }
    if (randomQuestion == 58) {
        question.innerText = `How many verses are in Exodus 7? `;
        answer1.innerText += `22 `;
        answer2.innerText += `25 `;
        answer3.innerText += `28 `;
        answer4.innerText += `31 `;
        correct_answer = 2;
    }
    if (randomQuestion == 59) {
        question.innerText = `How many verses are in Exodus 8? `;
        answer1.innerText += `26 `;
        answer2.innerText += `29 `;
        answer3.innerText += `32 `;
        answer4.innerText += `35 `;
        correct_answer = 3;
    }
    if (randomQuestion == 60) {
        question.innerText = `How many verses are in Exodus 9? `;
        answer1.innerText += `29 `;
        answer2.innerText += `31 `;
        answer3.innerText += `33 `;
        answer4.innerText += `35 `;
        correct_answer = 4;
    }
    if (randomQuestion == 61) {
        question.innerText = `How many verses are in Exodus 10? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 1;
    }
    if (randomQuestion == 62) {
        question.innerText = `How many verses are in Exodus 11? `;
        answer1.innerText += `7 `;
        answer2.innerText += `10 `;
        answer3.innerText += `13 `;
        answer4.innerText += `16 `;
        correct_answer = 2;
    }
    if (randomQuestion == 63) {
        question.innerText = `How many verses are in Exodus 12? `;
        answer1.innerText += `45 `;
        answer2.innerText += `48 `;
        answer3.innerText += `51 `;
        answer4.innerText += `54 `;
        correct_answer = 3;
    }
    if (randomQuestion == 64) {
        question.innerText = `How many verses are in Exodus 13? `;
        answer1.innerText += `13 `;
        answer2.innerText += `16 `;
        answer3.innerText += `19 `;
        answer4.innerText += `22 `;
        correct_answer = 4;
    }
    if (randomQuestion == 65) {
        question.innerText = `How many verses are in Exodus 14? `;
        answer1.innerText += `31 `;
        answer2.innerText += `34 `;
        answer3.innerText += `37 `;
        answer4.innerText += `40 `;
        correct_answer = 1;
    }
    if (randomQuestion == 66) {
        question.innerText = `How many verses are in Exodus 15? `;
        answer1.innerText += `24 `;
        answer2.innerText += `27 `;
        answer3.innerText += `30 `;
        answer4.innerText += `33 `;
        correct_answer = 2;
    }
    if (randomQuestion == 67) {
        question.innerText = `How many verses are in Exodus 16? `;
        answer1.innerText += `30 `;
        answer2.innerText += `33 `;
        answer3.innerText += `36 `;
        answer4.innerText += `39 `;
        correct_answer = 3;
    }
    if (randomQuestion == 68) {
        question.innerText = `How many verses are in Exodus 17? `;
        answer1.innerText += `7 `;
        answer2.innerText += `10 `;
        answer3.innerText += `13 `;
        answer4.innerText += `16 `;
        correct_answer = 4;
    }
    if (randomQuestion == 69) {
        question.innerText = `How many verses are in Exodus 18? `;
        answer1.innerText += `27 `;
        answer2.innerText += `30 `;
        answer3.innerText += `33 `;
        answer4.innerText += `36 `;
        correct_answer = 1;
    }
    if (randomQuestion == 70) {
        question.innerText = `How many verses are in Exodus 19? `;
        answer1.innerText += `23 `;
        answer2.innerText += `25 `;
        answer3.innerText += `27 `;
        answer4.innerText += `29 `;
        correct_answer = 2;
    }
    if (randomQuestion == 71) {
        question.innerText = `How many verses are in Exodus 20? `;
        answer1.innerText += `20 `;
        answer2.innerText += `23 `;
        answer3.innerText += `26 `;
        answer4.innerText += `29 `;
        correct_answer = 3;
    }
    if (randomQuestion == 72) {
        question.innerText = `How many verses are in Exodus 21? `;
        answer1.innerText += `27 `;
        answer2.innerText += `30 `;
        answer3.innerText += `33 `;
        answer4.innerText += `36 `;
        correct_answer = 3;
    }
    if (randomQuestion == 73) {
        question.innerText = `How many verses are in Exodus 22? `;
        answer1.innerText += `22 `;
        answer2.innerText += `25 `;
        answer3.innerText += `28 `;
        answer4.innerText += `31 `;
        correct_answer = 4;
    }
    if (randomQuestion == 74) {
        question.innerText = `How many verses are in Exodus 23? `;
        answer1.innerText += `33 `;
        answer2.innerText += `36 `;
        answer3.innerText += `39 `;
        answer4.innerText += `42 `;
        correct_answer = 1;
    }
    if (randomQuestion == 75) {
        question.innerText = `How many verses are in Exodus 24? `;
        answer1.innerText += `15 `;
        answer2.innerText += `18 `;
        answer3.innerText += `21 `;
        answer4.innerText += `24 `;
        correct_answer = 2;
    }
    if (randomQuestion == 76) {
        question.innerText = `How many verses are in Exodus 25? `;
        answer1.innerText += `34 `;
        answer2.innerText += `37 `;
        answer3.innerText += `40 `;
        answer4.innerText += `43 `;
        correct_answer = 3;
    }
    if (randomQuestion == 77) {
        question.innerText = `How many verses are in Exodus 26? `;
        answer1.innerText += `30 `;
        answer2.innerText += `33 `;
        answer3.innerText += `34 `;
        answer4.innerText += `37 `;
        correct_answer = 4;
    }
    if (randomQuestion == 78) {
        question.innerText = `How many verses are in Exodus 27? `;
        answer1.innerText += `21 `;
        answer2.innerText += `24 `;
        answer3.innerText += `27 `;
        answer4.innerText += `30 `;
        correct_answer = 1;
    }
    if (randomQuestion == 79) {
        question.innerText = `How many verses are in Exodus 28? `;
        answer1.innerText += `40 `;
        answer2.innerText += `43 `;
        answer3.innerText += `46 `;
        answer4.innerText += `49 `;
        correct_answer = 2;
    }
    if (randomQuestion == 80) {
        question.innerText = `How many verses are in Exodus 29? `;
        answer1.innerText += `40 `;
        answer2.innerText += `43 `;
        answer3.innerText += `46 `;
        answer4.innerText += `49 `;
        correct_answer = 3;
    }
    if (randomQuestion == 81) {
        question.innerText = `How many verses are in Exodus 30? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 4;
    }
    if (randomQuestion == 82) {
        question.innerText = `How many verses are in Exodus 31? `;
        answer1.innerText += `18 `;
        answer2.innerText += `21 `;
        answer3.innerText += `24 `;
        answer4.innerText += `27 `;
        correct_answer = 1;
    }
    if (randomQuestion == 83) {
        question.innerText = `How many verses are in Exodus 32? `;
        answer1.innerText += `32 `;
        answer2.innerText += `35 `;
        answer3.innerText += `38 `;
        answer4.innerText += `41 `;
        correct_answer = 2;
    }
    if (randomQuestion == 84) {
        question.innerText = `How many verses are in Exodus 33? `;
        answer1.innerText += `17 `;
        answer2.innerText += `20 `;
        answer3.innerText += `23 `;
        answer4.innerText += `26 `;
        correct_answer = 3;
    }
    if (randomQuestion == 85) {
        question.innerText = `How many verses are in Exodus 34? `;
        answer1.innerText += `26 `;
        answer2.innerText += `29 `;
        answer3.innerText += `32 `;
        answer4.innerText += `35 `;
        correct_answer = 4;
    }
    if (randomQuestion == 86) {
        question.innerText = `How many verses are in Exodus 35? `;
        answer1.innerText += `35 `;
        answer2.innerText += `38 `;
        answer3.innerText += `41 `;
        answer4.innerText += `44 `;
        correct_answer = 1;
    }
    if (randomQuestion == 87) {
        question.innerText = `How many verses are in Exodus 36? `;
        answer1.innerText += `36 `;
        answer2.innerText += `38 `;
        answer3.innerText += `40 `;
        answer4.innerText += `42 `;
        correct_answer = 2;
    }
    if (randomQuestion == 88) {
        question.innerText = `How many verses are in Exodus 37? `;
        answer1.innerText += `23 `;
        answer2.innerText += `26 `;
        answer3.innerText += `29 `;
        answer4.innerText += `32 `;
        correct_answer = 3;
    }
    if (randomQuestion == 89) {
        question.innerText = `How many verses are in Exodus 38? `;
        answer1.innerText += `22 `;
        answer2.innerText += `25 `;
        answer3.innerText += `28 `;
        answer4.innerText += `31 `;
        correct_answer = 4;
    }
    if (randomQuestion == 90) {
        question.innerText = `How many verses are in Exodus 39? `;
        answer1.innerText += `43 `;
        answer2.innerText += `46 `;
        answer3.innerText += `49 `;
        answer4.innerText += `52 `;
        correct_answer = 1;
    }
    if (randomQuestion == 91) {
        question.innerText = `How many verses are in Exodus 40? `;
        answer1.innerText += `35 `;
        answer2.innerText += `38 `;
        answer3.innerText += `41 `;
        answer4.innerText += `44 `;
        correct_answer = 2;
    }
    if (randomQuestion == 92) {
        question.innerText = `How many chapter are there in the book of Exodus? `;
        answer1.innerText += `38 `;
        answer2.innerText += `39 `;
        answer3.innerText += `40 `;
        answer4.innerText += `41 `;
        correct_answer = 3;
    }
    if (randomQuestion == 93) {
        question.innerText = `How many verses are the in Leviticus 1? `;
        answer1.innerText += `8 `;
        answer2.innerText += `11 `;
        answer3.innerText += `14 `;
        answer4.innerText += `17 `;
        correct_answer = 4;
    }
    if (randomQuestion == 94) {
        question.innerText = `How many verses are the in Leviticus 2? `;
        answer1.innerText += `16 `;
        answer2.innerText += `19 `;
        answer3.innerText += `22 `;
        answer4.innerText += `25 `;
        correct_answer = 1;
    }
    if (randomQuestion == 95) {
        question.innerText = `How many verses are the in Leviticus 3? `;
        answer1.innerText += `14 `;
        answer2.innerText += `17 `;
        answer3.innerText += `20 `;
        answer4.innerText += `23 `;
        correct_answer = 2;
    }
    if (randomQuestion == 96) {
        question.innerText = `How many verses are the in Leviticus 4? `;
        answer1.innerText += `29 `;
        answer2.innerText += `32 `;
        answer3.innerText += `35 `;
        answer4.innerText += `38 `;
        correct_answer = 3;
    }
}

function level_4_Questions () {
    /** The reason why level 4 is EXTREME, is because it will just be verses from the Bible, and the player will have
     * to answer exactly where it is located in the Bible
     */
    if (randomQuestion == 1) {
        question.innerText = `“For, brethren, ye have been called unto liberty; only use not liberty for an occasion to the flesh, but by love serve one another.” `;
        answer1.innerText += `John 3:16 `;
        answer2.innerText += `Galatians 5:13 `;
        answer3.innerText += `Romans 5:4 `;
        answer4.innerText += `Romans 11:9 `;
        correct_answer = 2;
    }
    if (randomQuestion == 2) {
        question.innerText = `Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.`;
        answer1.innerText += `Mark 8:3 `;
        answer2.innerText += `Mark 16:4 `;
        answer3.innerText += `Mark 6:9 `;
        answer4.innerText += `Matthew 5:16 `;
        correct_answer = 4;
    }
    if (randomQuestion == 3) {
        question.innerText = `But we are all as an unclean thing, and all our righteousnesses are as filthy rags; and we all do fade as a leaf; and our iniquities, like the wind, have taken us away.`;
        answer1.innerText += `Jeremiah 25:11 `;
        answer2.innerText += `Isaiah 64:6 `;
        answer3.innerText += `Isaiah 10:11 `;
        answer4.innerText += `Jeremiah 9:2 `;
        correct_answer = 2;
    }
    if (randomQuestion == 4) {
        question.innerText = `Blessed is the man that walketh not in the counsel of the ungodly, nor standeth in the way of sinners, nor sitteth in the seat of the scornful.`;
        answer1.innerText += `Proverbs 10:9 `;
        answer2.innerText += `Psalms 10:11 `;
        answer3.innerText += `Psalms 25:6 `;
        answer4.innerText += `Psalms 1:1 `;
        correct_answer = 4;
    }
    if (randomQuestion == 5) {
        question.innerText = `More to be desired are they than gold, yea, than much fine gold: sweeter also than honey and the honeycomb.`;
        answer1.innerText += `Psalms 19:10  `;
        answer2.innerText += `Proverbs 30:29 `;
        answer3.innerText += `Lamentations 3:2 `;
        answer4.innerText += `Leviticus 5:8 `;
        correct_answer = 1;
    }
    if (randomQuestion == 6) {
        question.innerText = `We give thee thanks, O Lord God Almighty, which art, and wast, and art to come; because thou hast taken to thee thy great power, and hast reigned.`;
        answer1.innerText += `Romans 9:1  `;
        answer2.innerText += `Numbers 7:12 `;
        answer3.innerText += `Revelation 11:17 `;
        answer4.innerText += `Deuteronomy 3:7 `;
        correct_answer = 1;
    }
    if (randomQuestion == 7) {
        question.innerText = `For wrath killeth the foolish man, and envy slayeth the silly one.`;
        answer1.innerText += `Ezekiel 6:9 `;
        answer2.innerText += `Job 30:9 `;
        answer3.innerText += `Job 6:40 `;
        answer4.innerText += `Job 5:2 `;
        correct_answer = 4;
    }
    if (randomQuestion == 8) {
        question.innerText = `And so it is written, The first man Adam was made a living soul; the last Adam was made a quickening spirit. `;
        answer1.innerText += `Romans 9:8 `;
        answer2.innerText += `Genesis 15:3 `;
        answer3.innerText += `2 Corinthians 6:9 `;
        answer4.innerText += `1 Corinthians 15:45 `;
        correct_answer = 3;
    }
    if (randomQuestion == 9) {
        question.innerText = `So teach us to number our days, that we may apply our hearts unto wisdom. `;
        answer1.innerText += `Psalms 90:12 `;
        answer2.innerText += `Psalms 56:3 `;
        answer3.innerText += `Ecclesiastes 3:26 `;
        answer4.innerText += `Ecclesiastes 11:9 `;
        correct_answer = 1;
    }
    if (randomQuestion == 10) {
        question.innerText = `What shall we say then? Shall we continue in sin, that grace may abound? `;
        answer1.innerText += `Romans 6:1 `;
        answer2.innerText += `Romans 6:6 `;
        answer3.innerText += `Romans 6:12 `;
        answer4.innerText += `Romans 6:18 `;
        correct_answer = 1;
    }
    if (randomQuestion == 11) {
        question.innerText = `I would seek unto God, and unto God would I commit my cause:  Which doeth great things and unsearchable; marvellous things without number: `;
        answer1.innerText += `Job 5:8-9 `;
        answer2.innerText += `Job 23:6-7 `;
        answer3.innerText += `Job 13: 3-5 `;
        answer4.innerText += `Judges 24:6 `;
        correct_answer = 1;
    }
    if (randomQuestion == 12) {
        question.innerText = `He disappointeth the devices of the crafty, so that their hands cannot perform their enterprise. He taketh the wise in their own craftiness: and the counsel of the froward is carried headlong. `;
        answer1.innerText += `1 Corinthians 1:20 `;
        answer2.innerText += `1 Corinthians 3:5 `;
        answer3.innerText += `Job 5: 12-13 `;
        answer4.innerText += `Job 11: 7-8 `;
        correct_answer = 3;
    }
    if (randomQuestion == 13) {
        question.innerText = `Where is the wise? where is the scribe? where is the disputer of this world? hath not God made foolish the wisdom of this world? `;
        answer1.innerText += `1 Corinthians 3:8 `;
        answer2.innerText += `1 Corinthians 1:20 `;
        answer3.innerText += `Romans 5:8 `;
        answer4.innerText += `Romans 6:13 `;
        correct_answer = 2;
    }
    if (randomQuestion == 14) {
        question.innerText = `The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined. `;
        answer1.innerText += `Matthew 22:5 `;
        answer2.innerText += `Isaiah 6:5 `;
        answer3.innerText += `Matthew 11:14 `;
        answer4.innerText += `Isaiah 9:2 `;
        correct_answer = 4;
    }
    if (randomQuestion == 15) {
        question.innerText = `Whoso loveth instruction loveth knowledge: but he that hateth reproof is brutish. `;
        answer1.innerText += `Proverbs 6:5 `;
        answer2.innerText += `Proverbs 12:1 `;
        answer3.innerText += `Proverbs 24:6 `;
        answer4.innerText += `Proverbs 30:9 `;
        correct_answer = 2;
    }
    if (randomQuestion == 16) {
        question.innerText = `By me princes rule, and nobles, even all the judges of the earth.  I love them that love me; and those that seek me early shall find me. `;
        answer1.innerText += `Proverbs 2:5 `;
        answer2.innerText += `Proverbs 3:12 `;
        answer3.innerText += `Proverbs 5:16 `;
        answer4.innerText += `Proverbs 8:27 `;
        correct_answer = 3;
    }
    if (randomQuestion == 17) {
        question.innerText = `Surely I am more brutish than any man, and have not the understanding of a man.  neither learned wisdom, nor have the knowledge of the holy. `;
        answer1.innerText += `Proverbs 10:5-6 `;
        answer2.innerText += `Proverbs 20:16-18 `;
        answer3.innerText += `Proverbs 25:4-5 `;
        answer4.innerText += `Proverbs 30:2-3 `;
        correct_answer = 4;
    }
    if (randomQuestion == 18) {
        question.innerText = `For the living know that they shall die: but the dead know not any thing, neither have they any more a reward; for the memory of them is forgotten. `;
        answer1.innerText += `Ecclesiastes 3:14 `;
        answer2.innerText += `Ecclesiastes 9:5 `;
        answer3.innerText += `Psalms 46: 11 `;
        answer4.innerText += `Psalms 50:34 `;
        correct_answer = 2;
    }
    if (randomQuestion == 19) {
        question.innerText = `Cast thy bread upon the waters: for thou shalt find it after many days. `;
        answer1.innerText += `Proverbs 15:3 `;
        answer2.innerText += `Proverbs 20:19 `;
        answer3.innerText += `Ecclesiastes 11:1 `;
        answer4.innerText += `Ecclesiastes 5:13 `;
        correct_answer = 3;
    }
    if (randomQuestion == 20) {
        question.innerText = `Hast thou commanded the morning since thy days; and caused the dayspring to know his place; `;
        answer1.innerText += `Job 29:13 `;
        answer2.innerText += `Job 41:3 `;
        answer3.innerText += `Job 25:6 `;
        answer4.innerText += `Job 38:12 `;
        correct_answer = 4;
    }
    if (randomQuestion == 21) {
        question.innerText = `Doth the wild ass bray when he hath grass? or loweth the ox over his fodder? Can that which is unsavoury be eaten without salt? or is there any taste in the white of an egg? `;
        answer1.innerText += `Job 6:5-6 `;
        answer2.innerText += `Job 3:9-10 `;
        answer3.innerText += `Job 12:20-21 `;
        answer4.innerText += `Job 16:11-12 `;
        correct_answer = 1;
    }
    if (randomQuestion == 22) {
        question.innerText = `For vain man would be wise, though man be born like a wild ass's colt. `;
        answer1.innerText += `Job 19:21 `;
        answer2.innerText += `Job 11:12 `;
        answer3.innerText += `Job 10:6 `;
        answer4.innerText += `Job 4:15 `;
        correct_answer = 2;
    }
    if (randomQuestion == 23) {
        question.innerText = `But the eyes of the wicked shall fail, and they shall not escape, and their hope shall be as the giving up of the ghost. `;
        answer1.innerText += `Job 10:18 `;
        answer2.innerText += `Job 10:19 `;
        answer3.innerText += `Job 11:20 `;
        answer4.innerText += `Job 11:21 `;
        correct_answer = 3;
    }
    if (randomQuestion == 24) {
        question.innerText = `Man that is born of a woman is of few days, and full of trouble.  He cometh forth like a flower, and is cut down: he fleeth also as a shadow, and continueth not. `;
        answer1.innerText += `Job 30:29-30 `;
        answer2.innerText += `Job 25:16-17 `;
        answer3.innerText += `Job 19:28-29 `;
        answer4.innerText += `Job 14:1-2 `;
        correct_answer = 4;
    }
    if (randomQuestion == 25) {
        question.innerText = `And that no man might buy or sell, save he that had the mark, or the name of the beast, or the number of his name. `;
        answer1.innerText += `Revelation 10:19 `;
        answer2.innerText += `Revelation 13:17 `;
        answer3.innerText += `Revelation 16:18 `;
        answer4.innerText += `Revelation 16:19 `;
        correct_answer = 2;
    }
    if (randomQuestion == 26) {
        question.innerText = `Wisdom crieth without; she uttereth her voice in the streets:  She crieth in the chief place of concourse, in the openings of the gates: in the city she uttereth her words, saying,  How long, ye simple ones, will ye love simplicity? and the scorners delight in their scorning, and fools hate knowledge? `;
        answer1.innerText += `Proverbs 1:18-19 `;
        answer2.innerText += `Proverbs 1:20-21 `;
        answer3.innerText += `Proverbs 1:22-23 `;
        answer4.innerText += `Proverbs 1:24-25 `;
        correct_answer = 2;
    }
    if (randomQuestion == 27) {
        question.innerText = `Thou coveredst it with the deep as with a garment: the waters stood above the mountains. At thy rebuke they fled; at the voice of thy thunder they hasted away. `;
        answer1.innerText += `Job 28:8-9 `;
        answer2.innerText += `Job 40:25-26 `;
        answer3.innerText += `Psalm 80:19-20 `;
        answer4.innerText += `Psalm 104:6-7 `;
        correct_answer = 4;
    }
    if (randomQuestion == 28) {
        question.innerText = `And I will deliver thee out of the hand of the wicked, and I will redeem thee out of the hand of the terrible. `;
        answer1.innerText += `Jeremiah 15:21 `;
        answer2.innerText += `Ezekiel 29:6 `;
        answer3.innerText += `Psalms 58:12 `;
        answer4.innerText += `Deuteronomy 15:3 `;
        correct_answer = 1;
    }
    if (randomQuestion == 29) {
        question.innerText = `Have not I held my peace even of old, and thou fearest me not? `;
        answer1.innerText += `Isaiah 32:6 `;
        answer2.innerText += `Isaiah 57:11 `;
        answer3.innerText += `Jeremiah 30:5 `;
        answer4.innerText += `Jeremiah 46:2 `;
        correct_answer = 2;
    }
    if (randomQuestion == 30) {
        question.innerText = `Love... does not behave rudely, does not seek its own, is not provoked, thinks no evil; `;
        answer1.innerText += `Proverbs 23:2 `;
        answer2.innerText += `Proverbs 23:7 `;
        answer3.innerText += `1 Corinthians 13:5 `;
        answer4.innerText += `1 Corinthians 13:8 `;
        correct_answer = 3;
    }
    if (randomQuestion == 31) {
        question.innerText = `Search me, O God, and know my heart: try me, and know my thoughts `;
        answer1.innerText += `Psalm 139:23 `;
        answer2.innerText += `Psalms 108:16 `;
        answer3.innerText += `Psalms 148:38 `;
        answer4.innerText += `Psalms 42:5 `;
        correct_answer = 1;
    }
    if (randomQuestion == 32) {
        question.innerText = `Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth `;
        answer1.innerText += `Romans 12:18 `;
        answer2.innerText += `2 Corinthians 9:12 `;
        answer3.innerText += `1 Timothy 6:8 `;
        answer4.innerText += `2 Timothy 2:15 `;
        correct_answer = 4;
    }
    if (randomQuestion == 33) {
        question.innerText = `He that sitteth in the heavens shall laugh: the Lord shall have them in derision. `;
        answer1.innerText += `Psalms 2:8 `;
        answer2.innerText += `Psalms 2:4 `;
        answer3.innerText += `Psalms 10:11 `;
        answer4.innerText += `Psalms 10:24 `;
        correct_answer = 2;
    }
    if (randomQuestion == 34) {
        question.innerText = `Say unto wisdom, Thou art my sister; and call understanding thy kinswoman: `;
        answer1.innerText += `Proverbs 10:9 `;
        answer2.innerText += `Proverbs 11:12 `;
        answer3.innerText += `Proverbs 7:4 `;
        answer4.innerText += `Proverbs 6:13 `;
        correct_answer = 3;
    }
    if (randomQuestion == 35) {
        question.innerText = `Woe unto him that saith to the wood, Awake; to the dumb stone, Arise, it shall teach! Behold, it is laid over with gold and silver, and there is no breath at all in the midst of it. `;
        answer1.innerText += `Habakkuk 2:19 `;
        answer2.innerText += `Jeremiah 10:14 `;
        answer3.innerText += `Jeremiah 11:12 `;
        answer4.innerText += `Habakkuk 3:6 `;
        correct_answer = 1;
    }
    if (randomQuestion == 36) {
        question.innerText = `Woe unto him that saith to the wood, Awake; to the dumb stone, Arise, it shall teach! Behold, it is laid over with gold and silver, and there is no breath at all in the midst of it. `;
        answer1.innerText += `Habakkuk 2:19 `;
        answer2.innerText += `Jeremiah 10:14 `;
        answer3.innerText += `Jeremiah 11:12 `;
        answer4.innerText += `Habakkuk 3:6 `;
        correct_answer = 1;
    }
    if (randomQuestion == 37) {
        question.innerText = `For the vision is yet for an appointed time, but at the end it shall speak, and not lie: though it tarry, wait for it; because it will surely come, it will not tarry. `;
        answer1.innerText += `Habakkuk 1:26 `;
        answer2.innerText += `Habakkuk 2:3 `;
        answer3.innerText += `Habakkuk 4:6 `;
        answer4.innerText += `Hebakkuk 2:15 `;
        correct_answer = 2;
    }
    if (randomQuestion == 38) {
        question.innerText = `For the preaching of the cross is to them that perish foolishness; but unto us which are saved it is the power of God. `;
        answer1.innerText += `1 Corinthians 1:18 `;
        answer2.innerText += `1 Corinthians 1:11 `;
        answer3.innerText += `Romans 8:6 `;
        answer4.innerText += `Romans 10:12 `;
        correct_answer = 1;
    }
    if (randomQuestion == 39) {
        question.innerText = `For it is written, I will destroy the wisdom of the wise, and will bring to nothing the understanding of the prudent. `;
        answer1.innerText += `1 Corinthians 1:14 `;
        answer2.innerText += `1 Corinthians 1:19 `;
        answer3.innerText += `Romans 9:6 `;
        answer4.innerText += `Romans 5:8 `;
        correct_answer = 2;
    }
    if (randomQuestion == 40) {
        question.innerText = `The Lord is not slack concerning his promise, as some men count slackness; but is longsuffering to us-ward, not willing that any should perish, but that all should come to repentance. `;
        answer1.innerText += `2 Peter 2:2 `;
        answer2.innerText += `2 Peter 2:1 `;
        answer3.innerText += `2 Peter 3:4 `;
        answer4.innerText += `2 Peter 3:9 `;
        correct_answer = 4;
    }
    if (randomQuestion == 41) {
        question.innerText = `But I say unto you which hear, Love your enemies, do good to them which hate you, `;
        answer1.innerText += `Matthew 16:8 `;
        answer2.innerText += `Mark 13:3 `;
        answer3.innerText += `Luke 6:27 `;
        answer4.innerText += `Matthew 14:3 `;
        correct_answer = 3;
    }
    if (randomQuestion == 42) {
        question.innerText = `A man shall not be established by wickedness: but the root of the righteous shall not be moved. `;
        answer1.innerText += `Proverbs 12:15 `;
        answer2.innerText += `Proverbs 12:3  `;
        answer3.innerText += `Proverbs 12:9 `;
        answer4.innerText += `Proverbs 13:4 `;
        correct_answer = 2;
    }
    if (randomQuestion == 43) {
        question.innerText = `“And lo a voice from heaven, saying, This is my beloved Son, in whom I am well pleased.” `;
        answer1.innerText += `Matthew 3:17  `;
        answer2.innerText += `Matthew 3:19  `;
        answer3.innerText += `Luke 3:21 `;
        answer4.innerText += `Luke 3:23 `;
        correct_answer = 1;
    }
    if (randomQuestion == 44) {
        question.innerText = `How long wilt thou sleep, O sluggard? when wilt thou arise out of thy sleep?   `;
        answer1.innerText += `Proverbs 5:18  `;
        answer2.innerText += `Proverbs 5:27  `;
        answer3.innerText += `Proverbs 6:7 `;
        answer4.innerText += `Proverbs 6:9 `;
        correct_answer = 4;
    }
    if (randomQuestion == 45) {
        question.innerText = `And seek the peace of the city whither I have caused you to be carried away captives, and pray unto the LORD for it: for in the peace thereof shall ye have peace.   `;
        answer1.innerText += `Jeremiah 29:7  `;
        answer2.innerText += `Jeremiah 32:3  `;
        answer3.innerText += `Jeremiah 35:19`;
        answer4.innerText += `Jeremiah 40:16 `;
        correct_answer = 1;
    }
    if (randomQuestion == 46) {
        question.innerText = `Dead flies cause the ointment of the apothecary to send forth a stinking savour: so doth a little folly him that is in reputation for wisdom and honour.   `;
        answer1.innerText += `Ecclesiastes 10:1  `;
        answer2.innerText += `Ecclesiastes 10:7  `;
        answer3.innerText += `Ecclesiastes 10:14  `;
        answer4.innerText += `Ecclesiastes 10:20 `;
        correct_answer = 1;
    }
    if (randomQuestion == 47) {
        question.innerText = `And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.   `;
        answer1.innerText += `Genesis 3:8  `;
        answer2.innerText += `Genesis 3:15  `;
        answer3.innerText += `Revelation 12:2  `;
        answer4.innerText += `Revelation 12:13  `;
        correct_answer = 2;
    }
    if (randomQuestion == 48) {
        question.innerText = `Thorns also and thistles shall it bring forth to thee; and thou shalt eat the herb of the field;   `;
        answer1.innerText += `Genesis 3:2  `;
        answer2.innerText += `Genesis 3:13  `;
        answer3.innerText += `Genesis 3:18  `;
        answer4.innerText += `Genesis 3:24  `;
        correct_answer = 3;
    }
    if (randomQuestion == 49) {
        question.innerText = `The grass withereth, the flower fadeth: but the word of our God shall stand for ever.   `;
        answer1.innerText += `Isaiah 40:8 `;
        answer2.innerText += `Isaiah 40:15  `;
        answer3.innerText += `Isaiah 40:31  `;
        answer4.innerText += `Isaiah 40:52  `;
        correct_answer = 1;
    }
    if (randomQuestion == 50) {
        question.innerText = `Let not mercy and truth forsake thee: bind them about thy neck; write them upon the table of thine heart:   `;
        answer1.innerText += `Proverbs 1:3 `;
        answer2.innerText += `Proverbs 2:3  `;
        answer3.innerText += `Proverbs 3:3  `;
        answer4.innerText += `Proverbs 4:3  `;
        correct_answer = 3;
    }
    if (randomQuestion == 51) {
        question.innerText = `But the very hairs of your head are all numbered   `;
        answer1.innerText += `Matthew 10:25 `;
        answer2.innerText += `Matthew 10:30  `;
        answer3.innerText += `Matthew 10:35  `;
        answer4.innerText += `Matthew 10:40  `;
        correct_answer = 2;
    }
    if (randomQuestion == 52) {
        question.innerText = `And GOD saw that the wickedness of man was great in the earth, and that every imagination of the thoughts of his heart was only evil continually.   `;
        answer1.innerText += `Genesis 8:3 `;
        answer2.innerText += `Genesis 8:6  `;
        answer3.innerText += `Genesis 6:5  `;
        answer4.innerText += `Genesis 6:7  `;
        correct_answer = 3;
    }
    if (randomQuestion == 53) {
        question.innerText = `He that walketh with wise men shall be wise: but a companion of fools shall be destroyed.   `;
        answer1.innerText += `Proverbs 10:20 `;
        answer2.innerText += `Proverbs 11:20  `;
        answer3.innerText += `Proverbs 12:20  `;
        answer4.innerText += `Proverbs 13:20  `;
        correct_answer = 4;
    }
    if (randomQuestion == 54) {
        question.innerText = `Though I speak with the tongues of men and of angels, but have not love, I have become sounding brass or a clanging cymbal.   `;
        answer1.innerText += `1 Corinthians 13:1  `;
        answer2.innerText += `1 Corinthians 13:3  `;
        answer3.innerText += `1 Corinthians 13:10  `;
        answer4.innerText += `1 Corinthians 13:13  `;
        correct_answer = 1;
    }
    if (randomQuestion == 55) {
        question.innerText = `Jesus answered, Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God.   `;
        answer1.innerText += `John 5:1  `;
        answer2.innerText += `John 3:3  `;
        answer3.innerText += `John 3:5  `;
        answer4.innerText += `John 5:11  `;
        correct_answer = 3;
    }
    if (randomQuestion == 56) {
        question.innerText = `Exalt her, and she shall promote thee: she shall bring thee to honour, when thou dost embrace her.   `;
        answer1.innerText += `Proverbs 3:4  `;
        answer2.innerText += `Proverbs 3:8  `;
        answer3.innerText += `Proverbs 4:6  `;
        answer4.innerText += `Proverbs 4:8  `;
        correct_answer = 4;
    }
    if (randomQuestion == 57) {
        question.innerText = `All the ways of a man are clean in his own eyes; but the LORD weigheth the spirits.   `;
        answer1.innerText += `Proverbs 16:2  `;
        answer2.innerText += `Proverbs 17:2  `;
        answer3.innerText += `Proverbs 16:5  `;
        answer4.innerText += `Porverbs 17:5  `;
        correct_answer = 1;
    }
    if (randomQuestion == 58) {
        question.innerText = `The preparations of the heart in man, and the answer of the tongue, is from the LORD.   `;
        answer1.innerText += `Proverbs 15:1  `;
        answer2.innerText += `Proverbs 16:1  `;
        answer3.innerText += `Proverbs 17:1  `;
        answer4.innerText += `Proverbs 18:1  `;
        correct_answer = 2;
    }
    if (randomQuestion == 59) {
        question.innerText = `The wise woman builds her house, But the foolish pulls it down with her hands.   `;
        answer1.innerText += `Proverbs 13:14  `;
        answer2.innerText += `Proverbs 13:23  `;
        answer3.innerText += `Proverbs 14:1  `;
        answer4.innerText += `Proverbs 14:5  `;
        correct_answer = 3;
    }
    if (randomQuestion == 60) {
        question.innerText = `A good man leaveth an inheritance to his children's children   `;
        answer1.innerText += `Proverbs 13:22  `;
        answer2.innerText += `Proverbs 14:22  `;
        answer3.innerText += `Proverbs 11:2  `;
        answer4.innerText += `Proverbs 12:2  `;
        correct_answer = 1;
    }
    if (randomQuestion == 61) {
        question.innerText = `The harvest truly is plenteous, but the labourers are few;   `;
        answer1.innerText += `Matthew 8:37  `;
        answer2.innerText += `Matthew 9:37  `;
        answer3.innerText += `Matthew 12:3  `;
        answer4.innerText += `Matthew 12:4  `;
        correct_answer = 2;
    }
    if (randomQuestion == 62) {
        question.innerText = `Foxes have holes, and the birds of the air have nests; but the Son of man hath not where to lay his head.   `;
        answer1.innerText += `Matthew 8:26  `;
        answer2.innerText += `Matthew 8:20  `;
        answer3.innerText += `Matthew 7:26  `;
        answer4.innerText += `Matthew 7:20  `;
        correct_answer = 2;
    }
    if (randomQuestion == 63) {
        question.innerText = `The mighty God, even the LORD, hath spoken, and called the earth from the rising of the sun unto the going down thereof.   `;
        answer1.innerText += `Psalm 30:1  `;
        answer2.innerText += `Psalm 40:1  `;
        answer3.innerText += `Psalm 50:1  `;
        answer4.innerText += `Psalm 60:1  `;
        correct_answer = 3;
    }
    if (randomQuestion == 64) {
        question.innerText = `When He assigned to the sea its limit, So that the waters would not transgress His command, When He marked out the foundations of the earth,   `;
        answer1.innerText += `Proverbs 8:29  `;
        answer2.innerText += `Proverbs 9:16  `;
        answer3.innerText += `Proverbs 10:29  `;
        answer4.innerText += `Proverbs 11:29  `;
        correct_answer = 1;
    }
    if (randomQuestion == 65) {
        question.innerText = `Cast thy bread upon the waters: for thou shalt find it after many days.   `;
        answer1.innerText += `Ecclesiastes 10:1  `;
        answer2.innerText += `Ecclesiastes 11:1  `;
        answer3.innerText += `Ecclesiastes 11:9  `;
        answer4.innerText += `Ecclesiastes 12:5  `;
        correct_answer = 2;
    }
    if (randomQuestion == 66) {
        question.innerText = `Yea, surely God will not do wickedly, neither will the Almighty pervert judgment.   `;
        answer1.innerText += `Job 31:12  `;
        answer2.innerText += `Job 32:12  `;
        answer3.innerText += `Job 33:12  `;
        answer4.innerText += `Job 34:12  `;
        correct_answer = 4;
    }
    if (randomQuestion == 67) {
        question.innerText = `Fools make a mock at sin: but among the righteous there is favour.   `;
        answer1.innerText += `Proverbs 12:3  `;
        answer2.innerText += `Proverbs 13:9  `;
        answer3.innerText += `Proverbs 14:9  `;
        answer4.innerText += `Proverbs 15:3  `;
        correct_answer = 3;
    }
    if (randomQuestion == 68) {
        question.innerText = `But pray ye that your flight be not in the winter, neither on the sabbath day: For then shall be great tribulation, such as was not since the beginning of the world to this time, no, nor ever shall be.   `;
        answer1.innerText += `Matthew 24:20  `;
        answer2.innerText += `Matthew 25:20  `;
        answer3.innerText += `Mark 13:17  `;
        answer4.innerText += `Mark 14:17  `;
        correct_answer = 1;
    }
    if (randomQuestion == 69) {
        question.innerText = `For false christs and false prophets will rise and show signs and wonders to deceive, if possible, even the elect.   `;
        answer1.innerText += `Matthew 23:22  `;
        answer2.innerText += `Matthew 24:22  `;
        answer3.innerText += `Mark 12:22  `;
        answer4.innerText += `Mark 13:22  `;
        correct_answer = 4;
    }
    if (randomQuestion == 70) {
        question.innerText = `And the gospel must first be preached to all the nations.   `;
        answer1.innerText += `Matthew 23:13  `;
        answer2.innerText += `Matthew 24:13  `;
        answer3.innerText += `Mark 13:10  `;
        answer4.innerText += `Mark 14:10  `;
        correct_answer = 3;
    }
    if (randomQuestion == 71) {
        question.innerText = `Hear ye now what the LORD saith; Arise, contend thou before the mountains, and let the hills hear thy voice   `;
        answer1.innerText += `Micah 3:1  `;
        answer2.innerText += `Micah 4:1  `;
        answer3.innerText += `Micah 5:1  `;
        answer4.innerText += `Micah 6:1  `;
        correct_answer = 4;
    }
    
}

function draw_clock_red_ticker(x, y, width, height, degrees_second, degrees_minute, degrees_hour) {

    function second_hand() {
        // 1. Save the current state of the canvas context
        ctx.save();
        // 2. Move the canvas origin (0,0) to the center of where the rectangle will be
        ctx.translate(x + width/2, y + height/2);
        // 3. Rotate the canvas grid (Convert degrees to radians)
        ctx.rotate((degrees_second * Math.PI) / 180);
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 4. Draw the rectangle centered on the new (0,0) origin
        ctx.fillStyle = 'rgb(231, 14, 14)';
        ctx.fillRect(-width / 1.5, -height / 1.5, width, height/1.1);
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();
    }

    function minute_hand() {
        // 1. Save the current state of the canvas context
        ctx.save();
        // 2. Move the canvas origin (0,0) to the center of where the rectangle will be
        ctx.translate(x + width/2, y + height/2);
        // 3. Rotate the canvas grid (Convert degrees to radians)
        ctx.rotate((degrees_minute * Math.PI) / 180);
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 4. Draw the rectangle centered on the new (0,0) origin
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(-width / 2, -height / 2, width/2, height/1.6);
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();
    }

    function hour_hand() {
        // 1. Save the current state of the canvas context
        ctx.save();
        // 2. Move the canvas origin (0,0) to the center of where the rectangle will be
        ctx.translate(x + width/2, y + height/2);
        // 3. Rotate the canvas grid (Convert degrees to radians)
        ctx.rotate((degrees_hour * Math.PI) / 180);
        // black shadow add
        ctx.shadowColor = "black";
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 4. Draw the rectangle centered on the new (0,0) origin
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(-width /2.5, -height / 2.5, width/2, height/1.8);
        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        // 5. Restore the context to its original state so future drawings aren't rotated
        ctx.restore();
    }


    function white_top_ticker_circle() {
        // inner white circle over lay over ticker
        var tick_circle_size = 2;
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(1282.5, 82.5, tick_circle_size, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgb(255, 255, 255)';
        ctx.fill();  
        // ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';          // Set outline color
        ctx.lineWidth = 1;                     // Set outline thickness
        // ctx.stroke();
    }


    minute_hand();
    hour_hand();
    second_hand();
    white_top_ticker_circle();


}

var rotate_page_1_world = 0;
var rotate_page_1_friends = 0;
function rotate_world_and_friend_challenge () {
    


    const rotate_world = document.getElementById('choice1');
    const rotate_friends = document.getElementById('choice3');

    rotate_page_1_world += 1;
    rotate_page_1_friends += 0.01;
    const degree_friends_can_rotate_up = 14;

    rotate_world.style.transform = `rotate(${rotate_page_1_world}deg)`;
    rotate_friends.style.transform = `rotate(${Math.sin(rotate_page_1_friends) * degree_friends_can_rotate_up}deg)`;
}

var snow_x_pos = [];
var snow_y_pos = [];
var snow_x_speed = [];
var snow_y_speed = [];
function let_it_snow () {
    const date = new Date();
    const month = date.getMonth();
    // maximum amount of snow that is allowed to appear on the screen
    const amount_of_snow_allowed = 100;
    const end_of_screen = canvas.width;
    const start_of_screen = 0;
    var random_x_speed = 0;
    var random_y_speed = 0;
    // fastest the snow can fall
    const max_snow_speed_allowed = 4;
    // slowest that the snow can fall
    const min_snow_speed_allowed = 0.5;
    const bottom_of_screen = canvas.height;
    
    function choose_random_snow_speed() {
        /** Alright so the way Math.random() works is by default it is range 0 to whatever you multiply it to, in our
         * case it is max_snow_speed_allowed, let's say that max_snow_speed_allowed equals 8, so it is range 0 to 8,
         *  then max_snow_speed_allowed is max_snow_speed_allowed
         * negated divided by 2 so it will be -4, so range 0 to 8 minus 4 is range -4 to positive 4
         */
        random_x_speed = ((Math.random() * max_snow_speed_allowed) + ((max_snow_speed_allowed * -1)/2));
        random_y_speed = ((Math.random() * max_snow_speed_allowed) + 0);
        while (random_x_speed == 0 || random_y_speed <= min_snow_speed_allowed) {
            // if any of the speeds equal zero, choose again
            choose_random_snow_speed();
        }
    }
    function draw_all_snow(index) {
         // inner white circle over lay over ticker
        const snow_size = 4;
        ctx.beginPath();
        // x, y, radius, start point circumference, end point circumference
        ctx.arc(snow_x_pos[index], snow_y_pos[index], snow_size, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(255, 255, 255,0.4)';
        ctx.fill();  
        // ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';          // Set outline color
        ctx.lineWidth = 1;                     // Set outline thickness
        // ctx.stroke();
    }

    // ORIGINAL was month >= 10 || month <= 1 because month in JavaScript goes from 0 to 11
    if (month >= 10 || month <= 1) {
        /* IMPORTANT: only if the month is November, December, January, and February, then it can snow */
        if (snow_x_pos.length < amount_of_snow_allowed) {
            for (let i = 0; i < amount_of_snow_allowed; i++) {
                choose_random_snow_speed();
                // randomly set initial snows' x positions all over the place
                snow_x_pos.push(((Math.random() * end_of_screen) + start_of_screen));
                // randomly set initial snows' y positions above the top of the screen
                snow_y_pos.push((Math.random() * canvas.height) * -1);
                snow_x_speed.push(random_x_speed);
                snow_y_speed.push(random_y_speed);
            }
        }

        // change their positions
        for (let i = 0; i < amount_of_snow_allowed; i++) {
            snow_x_pos[i] += snow_x_speed[i];
            snow_y_pos[i] += snow_y_speed[i];

            // if snow goes below the screen height, reset it on top of the screen randomly
            if (snow_y_pos[i] > bottom_of_screen) {
                snow_y_pos[i] = ((Math.random() * canvas.height) * -1);
                snow_x_pos[i] = ((Math.random() * end_of_screen) + start_of_screen);
            }
            draw_all_snow(i);
        }
        // console.log(snow_y_pos)
    }
}

async function makeA_Patch_Request_updating_online_frequently() {
  /** used to update the online count apart from the initial one that happens when the page section
   * is loaded
     */
  const url = server_source;

    /* don't write "online" or else the server will attempt to add to the online based off of our code
    write, "get_online" instead */
    const req_data = ["get_online"];

  try {
    const response = await fetch(url, {
      method: 'PATCH', // Specify the HTTP method
      headers: {
          'Content-Type': 'application/json' // Inform the server about the data format
      },
      body: JSON.stringify(req_data) // Convert the JavaScript object into a JSON string
    });
    
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Date Received: " , data);
    online = data.online;
    data_brokers = data.data_brokers;
    update_friends_data_using_data_broker_data();
    // need to save everyone's digital footprint
    save_Data_to_Local_or_Session_Storage();
  } catch (error) {
    console.error('Error making PATCH request:', error);
    online = 0; // helps user know that there is a connection issue and they are playing offline now
  }

}

var fps = 0;
var average_out_fps_array = [];
var average_out_fps = 0;
var different_second2 = 0;
// tells me the amount of time the user has spent in play.js in seconds
var stop_watch_in_seconds = 0;
function calculate_screen_fps () {
    if (data_has_been_retrieved_from_local_and_session_storage == false) {
        /* this function can only start running once all data has been loaded from local storage into our variables
        because since as a result of this function, every 60 seconds data is saved locally, if the data has
        not yet loaded into our variables, then we will be saving inaccurate data locally, causing the data
        to become corrupted */
        return;
    }
    const date = new Date();
    const seconds = date.getSeconds();

    const updates_every_60_seconds = 60;

    // happens every second
    if (seconds !== different_second2) {
        /* before it was only being done on home_page = 1 but now we're doing it on all pages because
        the patch request that's happening here in this if statement doesn't just update online count, but
        also updates your friends digital profile based off of Bible.io data broker networking, and to 
        ensure that people's friends board is as accurate as possible, we're going to be updating it
        on all pages */
        if (fps > 10 && home_page == 1 && ((stop_watch_in_seconds % updates_every_60_seconds) == 0)) {
            /* if the fps is less than 10, it either means the user has switched a tab therefore I don't
            want to update the online count, that's would just be a waste of server energy, or the device is
             struggling to connect, or they have an old device that's just really slow,
            
             -  updates online every 60 seconds apart from the initial loading of the screen */
             
            makeA_Patch_Request_updating_online_frequently();
            console.log("Updated Online Count");
        }
        different_second2 = seconds;
        stop_watch_in_seconds += 1;
        
        // store up to 5 different fps at 5 different seconds
        average_out_fps_array.push(fps);
        if (average_out_fps_array.length > 5) {
            // delete the first item
            average_out_fps_array.splice(0, 1);
        }
        fps = 0;

    }

    // happens every frame rate

    // frame rate / Hz
    fps += 1;

    // average out the fps to get an accurate fps of the last 5 seconds
    average_out_fps = 0;
    for (let i = 0; i < average_out_fps_array.length; i++) {
        average_out_fps += average_out_fps_array[i];
    }
    average_out_fps /= average_out_fps_array.length;
    average_out_fps = Math.round(average_out_fps);

    // black shadow add
    ctx.shadowColor = 'rgb(255, 255, 255)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillRect(1438, 710, 100, 24);

    // displaying the user's device fps whether they are a developer or not, it is sort of important information
    ctx.font = "18px Arial";
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText("FPS: " + average_out_fps, 1442, 728);

    // black shadow remove
    ctx.shadowColor = "white";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

}
function update_friends_data_using_data_broker_data () {
    organize_friends_places_based_off_of_points();
    // ensures that countries and bibletar display is always accurate everytime information is updated
    delete_countries_and_bibletars();
    // should happen before data is saved locally or sessionally
    if (data_brokers == undefined) {
        // nothing here, we're probably offline or nobody's data is being tracked yet
        return;
    }
    for (let i = 0; i < friends.name.length; i++) {
        var tracking_them_based_off_of_their_unique_code = false;
        if (friends.unique_code[i] < 0) {
            // we don't know their unique code yet - Track them based off of their name
            tracking_them_based_off_of_their_unique_code = false;
        } else {
            // Track them based off of their unique code
            tracking_them_based_off_of_their_unique_code = true;
        }

        for (let j = 0; j < data_brokers.length; j++) {
            const their_digital_footprint = data_brokers[j];
            if (tracking_them_based_off_of_their_unique_code == true) {
                if (friends.unique_code[i] == their_digital_footprint[4]) {
                    friends.online[i] = "Online";
                    friends.countries[i] = their_digital_footprint[0];
                    // updates their name if it has changed
                    friends.name[i] = their_digital_footprint[1];

                    friends.points[i] = their_digital_footprint[2]
                    friends.bibletar[i] = their_digital_footprint[3];
                    // don't update their unique code
                    break;
                }
            }  else {
                if (friends.name[i] == their_digital_footprint[1]) {
                    friends.online[i] = "Online";
                    friends.countries[i] = their_digital_footprint[0];
                    // don't update their name
                    friends.points[i] = their_digital_footprint[2]
                    friends.bibletar[i] = their_digital_footprint[3];
                    // updates their unique code
                    friends.unique_code[i] = their_digital_footprint[4];
                    break;
                }
            }
        }
    }

}

var friends_places_organized = [];
var friends_points_organized = [];
// do this at the start, that way script doesn't crash because there are no values in friends_places_organized
for (let i = 0; i < friends.points.length; i++) { friends_places_organized.push(i); }
function organize_friends_places_based_off_of_points () {
    /* Friends Board is only organized if the user is connected to the Bible.io Server */
    // sets the length of the array equal to 0 and deletes the old data
    friends_places_organized.length = 0;
    friends_points_organized.length = 0;
    for (let i = 0; i < friends.points.length; i++) { 
        friends_places_organized.push(i); 
        friends_points_organized.push(friends.points[i]); 
    }

    // swap sort
    for (let i = 0; i < friends_points_organized.length; i++) {
        for (let j = (i+1); j < friends_points_organized.length; j++) {
            if (friends_points_organized[i] < friends_points_organized[j]) {
                // swap them
                var temp_points = friends_points_organized[i];
                friends_points_organized[i] = friends_points_organized[j];
                friends_points_organized[j] = temp_points;

                var temp_places = friends_places_organized[i];
                friends_places_organized[i] = friends_places_organized[j];
                friends_places_organized[j] = temp_places;
            }
        }
    }
}

var live_x_pos = [];
function live_board_display () {
    const live_banner_height = 25;

    ctx.fillStyle = 'rgb(239, 0, 0)';    
    ctx.fillRect(0, 0, canvas.width, live_banner_height);
    
    const live_text_spacing = 60;
    const live_y_pos = 20;
    const live_speed_x = 0.3;
    const end_of_screen = 0;
    const amount_of_live_text = 100;

    while (live_x_pos.length < amount_of_live_text) {
        live_x_pos.push(live_text_spacing * live_x_pos.length);
    }

    for (let i = 0; i < live_x_pos.length; i++) {
        live_x_pos[i] -= live_speed_x;
        
        var farthest_live_text = live_x_pos[0];
        if (live_x_pos[i] < end_of_screen) {
            for (let j = 0; j < live_x_pos.length; j++) {
                if (live_x_pos[j] > farthest_live_text) {
                    farthest_live_text = live_x_pos[j];
                }
            }
            live_x_pos[i] = (farthest_live_text + live_text_spacing);
        }

        ctx.font = "20px Arial";

        // black shadow add
        ctx.shadowColor = 'rgba(0, 0, 0, 1)';
        ctx.shadowBlur = 3;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        ctx.fillStyle = 'rgb(255, 255, 255)';
        var bolden_text = 2;
        for (let k = 0; k < bolden_text; k++) {
            ctx.fillText("LIVE", live_x_pos[i], live_y_pos);
        }

        // black shadow remove
        ctx.shadowColor = "white";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }
}


function drawGame(time_alloted_for_each_game) {
    // before you draw anything set cursor to auto
    document.body.style.cursor = "auto";
    
    
    draw_Background();
    
    if (home_page == 1) {
        live_board_display();
        challenge_selector_display();
        titleText();
        friendsBoard();
        onlineDisplay();
        myScoresDisplay();
        displayLevels();
        myBibletar();
        extra_info_and_images();
        rotate_world_and_friend_challenge();
    } else if (home_page == 2) {
        connectPlayers();
        /** declared loadingbox inside connectPlayers() function, that way it doesn't go on top
         * of the box that says connect players on computers with smaller screen dimensions
        */
       // loadingBox();
       myBibletar();
    } else if (home_page == 3) {
        draw_All_Players();
        display_Game_Time(60);
        questions_background();
        if (kicked_out == true && game_finished == false) {
            spectatorMode();
        } else {
            if ((time_alloted_for_each_game - timer) <= 60 && ((time_alloted_for_each_game - timer) > 0)) {
                questions_Display();
                you_did_not_enter_a_value();
            }
        }
        if (game_finished == true) {
            broadcast_game_is_over(60);
        }
        if ((time_alloted_for_each_game - timer) > 60) {
            tell_players_to_get_ready();
        }
    } else if (home_page == 4) {
        show_results();
    }

    if (home_page == 4) {
        displayMouseX_and_MouseY(1000, 35);
    } else {
        displayMouseX_and_MouseY(280, canvas.height - 20);
    }

    show_or_hide_html_elements(60);
    start_timer();
    calculate_screen_fps();
    
}

// AUTOMATIC SCALE AND WEB ZOOMS FUNCTIONS AND DATA
const standard_bibleio_screen_width_size = JSON.parse(sessionStorage.getItem('standard_bibleio_screen_width_size'));
var scaled_screen_size = false;
var width_of_screen_size;
var scale = 1;
const convert_height_based_off_width = JSON.parse(sessionStorage.getItem('convert_height_based_off_width'));
/* checks at the start, otherwise will jitter when user tries to zoom in or out, and makes 
zooming in or out impossible */
var zoom_in;
if (window.innerWidth <= standard_bibleio_screen_width_size) {
    zoom_in = false;
} else {
    zoom_in = true;
}

function reset_zoom_data_because_user_switched_mobile_or_device_into_portrait_or_landscape_mode () {
    /* Alright, so why do I have to do this, the reason being is because I noticed that when you
    switch your mobile into portrait or landscape mode, you actually need to rescale the 
    zoom because both window.scren.width and window.innerWidth will change making
    the previous zoom inaccurate */
    // reset scaled_screen_size to false
    scaled_screen_size = false;
    // reset scale to default number which is one
    scale = 1;
    /* IMPORTANT!!!!
    only set it to window.innerWidth, if you need to run tests, otherwise it should equal window.screen.width
    */
   if (device_automatically_updates_width_and_height == true) {
        // it updates width to the correct width so I just have to set it to the screen's width
        width_of_screen_size = window.screen.width;
   } else {
        // it doesn't update so I have to update it to width or height when the user rotates their device
       if (landscape_mode == true) {
           width_of_screen_size = window.screen.width;
       } else {
            width_of_screen_size = window.screen.height;
       }
   }
    /* checks at the start, otherwise will jitter when user tries to zoom in or out, and makes 
zooming in or out impossible */
    if (width_of_screen_size <= standard_bibleio_screen_width_size) {
        zoom_in = false;
    } else {
        zoom_in = true;
    }
    /* reset necessary data, ok now you can re call the scale_web_size_based_on_users_pc_or_mobile_width
    function */
    scale_web_size_based_on_users_pc_or_mobile_width();
}

function scale_web_size_based_on_users_pc_or_mobile_width () {
    // this function was originally made in play.js
    /** The goal of this function is to automatically scale the screen size of the user's device
     * to the default average size that it should be for the Bible.io on PC, in landscape mode, however
     * users are still free to zoom in and out via their devices if they want to and if deemed necessary
    */

    /* IMPORTANT!!!!
    only set it to window.innerWidth, if you need to run tests, otherwise it should equal window.screen.width
    */
    if (device_automatically_updates_width_and_height == true) {
        // it updates width to the correct width so I just have to set it to the screen's width
        width_of_screen_size = window.screen.width;
    } else {
        // it doesn't update so I have to update it to width or height when the user rotates their device
        if (landscape_mode == true) {
           width_of_screen_size = window.screen.width;
        } else {
            width_of_screen_size = window.screen.height;
        }
    }
   
    // console.log((window.innerWidth - 2)/(window.innerHeight - 90));  
   
    /* do 2 - scale so that scale acts as 1 at the start and increases the left side of the operator comparison, 
    since I'm no longer do += I'm doing -= */
    if (zoom_in == false) {
        // zoom out
        if (scaled_screen_size == false) {
            /* does it only once upon screen loading, 
            that way zoom in and out on their computer doesn't get broken, but it doesn't matter 
            anymore even if I removed it, unless I changed width_of_screen_size to equal window.innerWidth
            then it would be broken, but I am going to keep it here just in case for some reason
            I need to run more tests because of complaints for users
            */
            // do it while the screen size is smaller than the standard bible.io screen length
            while ((width_of_screen_size*(1/scale)) < standard_bibleio_screen_width_size) {
                // when I decrease the scale, the screen for the body zooms out
                // 0.01 is more accurate than 0.1
                scale -= 0.01;
                // console.log(width_of_screen_size);
            }
        }
        canvas.width = (width_of_screen_size*(1/scale));
        canvas.height = (canvas.width / convert_height_based_off_width);
        // console.log(scale)
    }
    
    if (zoom_in == true) {
        // zoom in
        if (scaled_screen_size == false) {
            /* does it only once upon screen loading, 
            that way zoom in and out on their computer doesn't get broken but it doesn't matter 
            anymore even if I removed it, unless I changed width_of_screen_size to equal window.innerWidth
            then it would be broken, but I am going to keep it here just in case for some reason
            I need to run more tests because of complaints for users
            */
            
            // do it while the screen size is bigger than the standard bible.io screen length
            
            while (width_of_screen_size*(2 - scale) > standard_bibleio_screen_width_size) {
                // when I increase scale, the screen for body zooms in
                // 0.01 makes it more accurate than 0.1
                scale += 0.01;
            }
        }
        canvas.width = (width_of_screen_size*(2 - scale));
        canvas.height = (canvas.width / convert_height_based_off_width);
        
    }

    // set to true at the end so that the zoom in only happens at the very start of the screen loading
    scaled_screen_size = true;


    /* Take note 
    The zoom property accepts positive numbers (where 1 is 100%, 1.5 is 150%, 0.5 is 50%) 
    or percentages (like 150%), plus keywords. A negative number like -3 is out of range, so 
    the style declaration is discarded or falls back to 1, which is why is use multiplication
    for zoom ins, and division for zoom zoom out*/
    document.body.style.zoom = scale;

    // console.log(window.screen.width/window.screen.height);
    // console.log(canvas.height);

    // console.log(window.screen.width);

    /* 
    I want to further explain this function, there are lots of things that I am doing here that can be
    very confusing especially when zooming in and out, you have to be mindful of the fact this function 
    is logical, and works highly accurately, but the way the logic is presented can be confusing. First of
    all, remember that the zooming in and out and scaling the screen size based off of there user's
    screen width is done at the very start, if not then the screen would jitter when they tried zooming
    in or out, when a user zooms out, it is believed that the user has a big computer, so Bible.io will
    scale the screen accordingly and will make the screen size larger, when a user zooms in, it is believed
    that the user has a small screen so it will zoom out accordingly, this is why when a user zooms in or
    out and refreshes it looks like all their efforts to zoom in or out are ignored. READ THE NEXT LINE
    IT IS VERY IMPORTANT
    however that has changed because in javascript there are 2 things called
    window.screen.width and window.innerWidth
    window.screen.width measures the total width of the user's physical monitor, whereas
     window.innerWidth measures the width of the browser's viewable content area (the viewport)

     in simple words this means, window.screen.width is not affected when a user zooms in or out
     while window.innerWidth is affected by it that's the trick, since I have tested everything
     and I know that it works, I can change window.innerWidth to window.screen.width
    */
}

function resizeCanvas() {
    // Sets the internal drawing resolution to the exact window bounds

    // I commented out this because I'm using the scale_web_size function down below
    // canvas.width = window.innerWidth -2;
    // canvas.height = window.innerHeight -90;

    /* canvas size must be set (canvas.width = something a dn canvas.width = something) before 
    anything is drawn on the screen, which happens in the 
    scale_web_size function, I'm calling this function below */
    scale_web_size_based_on_users_pc_or_mobile_width();
    
    /* Note: Changing the canvas size clears the context state. 
    Redraw or call your render function*/
}
function gameLoop() {
    /**Wiping the entire screen clear is important before drawing your next batch */
    resizeCanvas();
    wipeOutEntireScreen();
    /* I'm only using the smoothing here to get the bibletars to look cleaner and have the appearance of high
    resolution when you zoom in on them, because I've noticed that when I stream videos on youtube, the bibletars
    look super fuzzy and blurry, which is also due to the fact that youtube drops the resolution of my video
    which I guess is one of the reason why people use different type of softwares to capture video sometimes
    but apart from that I want to have the highest resolution I possibly can on play.js especially because it is
    the only place where the bibletars are drawn in mini size which is in search mode where other players drop
    into your room and in the live game. And because I don't want to change canvas.width this is pretty much my
    only option unless I want to try and use an external library */
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    drawGame(60);
    /** All that requestAnimationFrame does it create a forever loop that can help me make
     * games or animations also, you can't control the fps it specifically hooked to match your
     * monitor's physical refresh rate
     */
    requestAnimationFrame(gameLoop);
}

/** Inititalize Dimensions on load */
gameLoop();

// console.log(ctx);