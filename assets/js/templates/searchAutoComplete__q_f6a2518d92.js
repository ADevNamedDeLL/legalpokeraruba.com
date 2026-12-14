if (typeof CBSJSTemplates == 'undefined') {
    var CBSJSTemplates = {
        render: function(tpl, args) {
            return tpl(args);
        }
    };
}
(function() {
        function truncate(str, length) {
    if (typeof str == 'undefined') return '';
    var res = str.split(":");
    var adj;
    if(res.length > 1) {
        adj = res[1];
    } else {
        adj = res[0];
    }

    return adj.length <= length ? adj : adj.substring(0, length) + '...';
}        function truncate_and_bold(str, length, match) {

    var adj, beginning, replace, end, ret, beginning2, replace2, end2 = '';
    var ind = 0;

    while(str.indexOf('  ')!=-1)str.replace('  ',' ');

    if (typeof str == 'undefined') return '';
    adj = str.length <= length ? str : str.substring(0, length) + '...';

    match = decodeURIComponent(match.replace(/\+/g, ' '));

    ind = adj.toLowerCase().indexOf(match.toLowerCase());

    if(ind != -1) {
        beginning = adj.slice(0,ind);
        replace = '<span class="embolden">' + adj.slice(ind, ind + match.length) + '</span>';
        end = adj.slice(ind+match.length,adj.length);

        ind = end.toLowerCase().indexOf(match.toLowerCase());
        if(ind != -1) {
            beginning2 = end.slice(0,ind);
            replace2 = '<span class="embolden">' + end.slice(ind, ind + match.length) + '</span>'
            end2 = end.slice(ind+match.length,end.length);
            end = beginning2 + replace2 + end2;
        }

        ret = beginning + replace + end;
    } else {
        ret = str;
    }

    return ret;
}        function videoTitleSub(airdate, duration, episode, season) {
    var title = "Aired " + airdate + '<span class="separator"></span>';
    title += 'S' +season + ' Ep' + episode;
    title += ' (' + duration + ')';
    return title;
}        function thumb(url, width) {
    if (typeof url != 'string') return '';
    return url.replace('http://thumbnails.cbsig.net', 'http://wwwimage.cbsstatic.com' + '/thumbnails/videos/' + 'w' + width);
}                    CBSJSTemplates.searchAutoComplete = {                autocomplete_popup1: function(args) { return CBSJSTemplates.render(function(obj){
var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};
with(obj||{}){
__p+='';
if (data.videos.length > 0) {var featured_video = data['videos'][0];}if(typeof featured_video != "undefined") {
__p+='<div class="search-featured-video-wrapper elucidated"><h5>'+
((__t=( featured_video.series_title ))==null?'':__t)+
'</h5>Latest Episode:<br><a class="search-featured-video-videobox" title="'+
((__t=( featured_video.title ))==null?'':__t)+
'" href="'+
((__t=( featured_video.url ))==null?'':__t)+
'"><div class="videobox" id=""><div class="caption wp-sprite"><div class="search-show-title">'+
((__t=( truncate(featured_video.title, 24) ))==null?'':__t)+
'</div><span class="search-ep-title">'+
((__t=( videoTitleSub(featured_video.airdate, featured_video.duration, featured_video.episode_number, featured_video.season_number) ))==null?'':__t)+
'</span></div><img src="'+
((__t=( thumb(featured_video.thumb.large, 220)))==null?'':__t)+
'"  border="0" width="220" height="124" /></div></a></div>';
 } 
__p+='<div class="search-shows-list">';
  c = data['terms'].length;for (var i = 0; i < c; i++) {var term = data['terms'][i]; 
__p+='<a href="'+
((__t=( term.path ))==null?'':__t)+
'" title="'+
((__t=( term.show_title ))==null?'':__t)+
'">'+
((__t=( truncate_and_bold(term.show_title, 32, aSearch) ))==null?'':__t)+
'</a><br>';
  } 
__p+='</div>';
 var enc_search = aSearch; 
__p+='<a href="/sitesearch/results/?q='+
((__t=( enc_search ))==null?'':__t)+
'"><div class="search-more-btn"><div class="search-more-inner"><img src="/assets/images/homepage/2013/search_r_arrow.jpg" />More Results</div></div></a><div id="search-name" style="display:none;" data-title=""></div>';
}
return __p;
}, args) }
            };
    }());