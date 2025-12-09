import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import DummyCom from './DummyCom';

export default function AdminMain() {
  return (
     <Tabs className={`p-2`}>
           <h1>Admin Management </h1>
               <TabList>
                   <Tab>Super Admin</Tab>
                   <Tab>Mother</Tab>
                   <Tab>Master</Tab>
                   <Tab>Admin</Tab>
                   
               </TabList>
   
               <TabPanel>
                   <DummyCom />
               </TabPanel>
               <TabPanel>
                   <DummyCom />
               </TabPanel>
               <TabPanel>
                   <DummyCom />
               </TabPanel>
               <TabPanel>
                   <DummyCom />
               </TabPanel>
               
           </Tabs>
  )
}
