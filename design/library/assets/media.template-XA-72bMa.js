import{a as i,h as e}from"./html-DdHMX-R3.js";let o=0;const c=(a,t)=>e`
    <img src="${a.url}" alt="${a.alt}"${i("class",t)}
         style="object-position: ${a.focalPoint??"50% 50%"};" />`,n=(a,t)=>e`
    <div class="image-container">
        <div${i("class",t)}>
            <img src="${a.url}" alt="${a.alt}"
                 style="object-position: ${a.focalPoint??"50% 50%"};" />
        </div>
    </div>`,d=a=>{const t=`item_story-video-${o++}`;return e`
    <div class="media-item" data-video-item data-video-type="youtube">
        <div class="media-item-container">
            <figure class="media-video video-iframe">
                <div data-youtube-id="${a.videoId}"
                     id="${t}" width="640" height="360"
                     data-src="https://www.youtube.com/embed/${a.videoId}?autoplay=0&controls=1&rel=0&modestbranding=1&loop=0&fs=0&iv_load_policy=3&autohide=0&enablejsapi=1&mute=0&showinfo=0"
                     frameborder="0" allow="autoplay; fullscreen"
                     title="${a.title}"></div>
            </figure>
            <button class="media-item-play" data-video-play type="button"><span class="visually-hidden">Play video</span></button>
            <img src="${a.fallbackImage.url}" alt="${a.title}" />
        </div>
    </div>`},s=a=>e`
    <div class="media-item" data-video-item data-video-type="vimeo">
        <div class="media-item-container">
            <figure class="media-video video-iframe">
                <iframe width="640" height="360"
                        data-src="https://player.vimeo.com/video/${a.videoId}"
                        frameborder="0"
                        allowfullscreen
                        title="${a.title}"
                        aria-describedby="videosummary-${a.videoId}"
                        data-video></iframe>
            </figure>
            <button class="media-item-play" data-video-play type="button"><span class="visually-hidden">Play video</span></button>
            <img src="${a.fallbackImage.url}" alt="${a.title}" />
        </div>
    </div>`,l=a=>e`
    <div class="media-item" data-video-item data-video-type="native">
        <div class="media-item-container">
            <figure class="media-video video-native">
                <video controls aria-label="hit space to toggle play/pause" aria-describedby="videosummary-${a.title}" data-video data-src="${a.videoId}">
                    <source data-src="${a.videoId}" type="video/mp4">
                </video>
            </figure>
            <button class="media-item-play" data-video-play type="button"><span class="visually-hidden">Play video</span></button>
            <img src="${a.fallbackImage.url}" alt="${a.title}" />
        </div>
    </div>`,v=a=>a.source==="youtube"?d(a):a.source==="vimeo"?s(a):l(a);export{n as a,c as i,v};
