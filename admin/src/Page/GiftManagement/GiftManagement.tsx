import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import AddGiftForm from './AddGiftForm';
import GiftList from './GiftList';
export default function GiftManagement() {
  return (
     <Tabs className={`p-2 `}>
            <TabList className={`items-center content-center text-center my-2.5`}>
                <Tab>Gift Management </Tab>
                <Tab>Gift List</Tab>
             
                
            </TabList>

            <TabPanel className={`text-left`}>
                <AddGiftForm />
            </TabPanel>
            <TabPanel>
                <GiftList />
            </TabPanel>
            
            
        </Tabs>
  )
}
