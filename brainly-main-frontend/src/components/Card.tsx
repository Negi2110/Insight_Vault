import { ShareIcon } from "../icons/ShareIcon";

interface CardProps{
    title:string,
    link:string,
    type:"twitter" | "youtube" | "blog" | "podcast" | "gist" | "docs" |"tags" |"images" | "notes"
}
export function Card({title,link,type}:CardProps){
    return <div>
        <div className="p-4 bg-white rounded-md shadow-md border-gray-200 max-w-72 border">
             <div className="flex justify-between">
                <div className="flex items-centre text-sm">
                    <div className="text-gray-500 pr-4">
                     <ShareIcon/>
                    </div>

                 {title}
                </div>
                <div className="flex items-centre">
                    <div className="pr-2 text-gray-500" >
                        <a href={link} target="_blank">
                        <ShareIcon/>
                        </a>
                    </div>
                    <div className=" text-gray-500" >
                    <ShareIcon/>
                    </div>
                    

                </div>

             </div>
            <div className="pt-4">
                    {/* Render YouTube embed if type is "youtube" */}
                    {type === "youtube" && (
                        <iframe
                            className="w-full"
                            src={link
                                .replace("watch", "embed")
                                .replace("?v=", "/")}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        ></iframe>
                    )}

                    {/* Render Twitter embed if type is "twitter" */}
                    {type === "twitter" && (
                        <blockquote className="twitter-tweet">
                            <a href={link.replace("x.com", "twitter.com")}></a>
                        </blockquote>
                    )}
                    {type==="blog" && (
                        <a href={link} target="_blank" className="ext-blue-600 underline"> Read Blog →</a>
                    )}
                </div>


        </div>

    </div>
    
}