import { ArticleBlogIcon } from "../icons/ArticleBlogsIcon";
import {GistIcon } from "../icons/GistIcon";
import { IamgeIcon } from "../icons/ImageIcon";
import { Logo } from "../icons/Logo";
import { NotesIcon } from "../icons/NotesIcon";
import { PdfIcon } from "../icons/PdfIcon";
import { TagIcon } from "../icons/TagIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { PodcastIcon } from "./PodcastIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar(){

    return <div className="h-screen bg-white border-r w-72 fixed left-0 top-0 pl-6">
           <div className="flex text-2xl pt-8 items-center">
            <div className="pr-2 text-purple-600">
                <Logo/>
            </div>
             Brainly            
           </div>
           <div className="pt-8 pl-4 ">
               <SidebarItem text="Twitter" icon={<TwitterIcon/>}/>
               <SidebarItem text="Youtube" icon={<YoutubeIcon/>}/>
               <SidebarItem text="Blog" icon={<ArticleBlogIcon/>}/>
               <SidebarItem text="Podcast" icon={<PodcastIcon/>}/>
               <SidebarItem text="Gist" icon={<GistIcon/>}/>
               <SidebarItem text="docs" icon={<PdfIcon/>}/>
               <SidebarItem text="Tags" icon={<TagIcon/>}/>
               <SidebarItem text="Images" icon={<IamgeIcon/>}/>
               <SidebarItem text="Notes" icon={<NotesIcon/>}/>

           </div>
    </div>

}