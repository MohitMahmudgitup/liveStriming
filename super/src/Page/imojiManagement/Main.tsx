import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ManageEmojiForm from './ManageEmojiForm';
import ManageEmojiMessageForm from './ManageEmojiMessageForm';
import EmojiMessageList from './EmojiMessageList';
import EmojiImageList from './EmojiImageList';
export default function Main() {
  return (
     <Tabs className={`p-2 `}>
           <h1 className='text-center text-2xl'>Emoji Management </h1>
               <TabList className={`items-center content-center text-center my-2.5`}>
                   <Tab>Emoji </Tab>
                   <Tab>Emoji List </Tab>
                   <Tab>Text Emoji</Tab>
                   <Tab>Text Emoji List</Tab>
 
               </TabList>
               <TabPanel className={`text-left`}>
                   <ManageEmojiForm />
               </TabPanel>
               <TabPanel>
                   <ManageEmojiMessageForm />
               </TabPanel>
               <TabPanel>
                   <EmojiMessageList />
               </TabPanel>
               <TabPanel>
                   <EmojiImageList />
               </TabPanel>

           </Tabs>
  )
}
