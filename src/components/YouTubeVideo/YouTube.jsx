import {useEffect, useState} from 'react'
import './youtube.css'

 function YouTube() {
    const [YouTubeVideos, setYouTubeVideos] = useState([]);
    useEffect(() => {
        fetch(
            "https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=UCC8tUGeAhc4pd6WfdTtYCog&maxResults=6&key=AIzaSyDuSXjNFZfvRkBBlyTuKDprUU-EsbO3xzg"
        )
        .then((res) => res.json())
        .then((data) => {
            setYouTubeVideos(data.items);
        });
 
    }, []);

    console.log(YouTubeVideos);
  return (
    <div>
      <section className='youTubeVideosWrapper'>
        <div className="allVideosWrapper">
            <div className="container">
                <div className="title">
                            <br />
                            <h1>Latest video</h1>
                            <br />
                        </div>
                <div className="row">
                    <div className="col">
                    </div>

                    {YouTubeVideos?.map((singleVideo, i) =>{
                       let vidId = singleVideo.id.videoId;
                        let vidLink = `https://www.youtube.com/watch?v=${vidId}`;
                        let videoWraper = (
                            <div key={i} className="col-sm12 col-md6 col-lg4">
                              <div className="singleVideoWrapper">
                                <div className="videoThambnel">
                                    <a href={vidLink} target='_blank' rel='noreferrer'>
                                        <img src={singleVideo.snippet.thumbnails.high.url} alt="thumbnails" />
                                    </a>
                                </div>
                                <div className="videoInfoWrapper">
                                    <div className='videoTitle'>
                                        <a href={vidLink} target='_blank' rel='noreferrer'>
                                             src={singleVideo.snippet.title}
                                        </a>
                                    </div>
                                    <div className="videoDesc">
                                        {singleVideo.snippet.description}
                                    </div>
                                </div>
                              </div>
                            </div>
                    );
                    return videoWraper;
                    })}
                </div>
            </div>
        </div>
      </section>
    </div>
  )
}
export default YouTube;