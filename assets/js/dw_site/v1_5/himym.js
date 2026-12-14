var dvar_daypart = "primetime";
var dvar_genre = "comedy";
var dvar_seccategory = "home";

str = document.location.href;
if(str.indexOf('shows/how_i_met_your_mother/about')>1) {
    dvar_seccategory = "about";
}
if(str.indexOf('shows/how_i_met_your_mother/barneys_blog')>1) {
    dvar_seccategory = "barney's blog";
}
if(str.indexOf('shows/how_i_met_your_mother/cast')>1) {
    dvar_seccategory = "cast";
}
if(str.indexOf('shows/how_i_met_your_mother/connect')>1) {
    dvar_seccategory = "connect with show";
}
if(str.indexOf('shows/how_i_met_your_mother/episodes')>1) {
    dvar_seccategory = "episodes";
}
if(str.indexOf('shows/how_i_met_your_mother/music-vault')>1) {
    dvar_seccategory = "music vault";
}
if(str.indexOf('shows/how_i_met_your_mother/news')>1) {
    dvar_seccategory = "news";
}
if(str.indexOf('shows/how_i_met_your_mother/photos')>1) {
    dvar_seccategory = "photos";
}
if(str.indexOf('shows/how_i_met_your_mother/shop')>1) {
    dvar_seccategory = "shop";
}
if(str.indexOf('shows/how_i_met_your_mother/video')>1) {
    dvar_seccategory = "video";
}
if(str.indexOf('shows/how_i_met_your_mother/video_trivia')>1) {
    dvar_seccategory = "video trivia";
}
if(str.indexOf('shows/how_i_met_your_mother/playlist')>1) {
    dvar_seccategory = "playlist";
}
if(str.indexOf('shows/how_i_met_your_mother/what-we-know-about-the-mother-timeline')>1) {
    dvar_seccategory = "timeline";
}
if(str.indexOf('shows/how_i_met_your_mother/legendary-cast/video')>1) {
    dvar_seccategory = "legendary web series";
}
if(str.indexOf('legalpokeraruba.com') > -1 || str.indexOf("/aruba-poker")>1) {
    dvar_seccategory = "casino gambling";
    DW_subsub = "35310";
    DW_page_type = "6733";
}