import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import AgencyList from './agencies/AgencyList';
import AllAgenciesList from './agencies/AllAgenciesList';
import CreateAgencyAccount from './agencies/CreateAgencyAccount';


export default function AgenciesManagement() {
    return (
        <Tabs>
            <TabList>
                <Tab>Agency Pending Application</Tab>
                <Tab>All Agency Application</Tab>
                <Tab>Create Agency Account</Tab>
            </TabList>

            <TabPanel>
                <AgencyList />
            </TabPanel>
            <TabPanel>
                <AllAgenciesList />
            </TabPanel>
            <TabPanel>
                <CreateAgencyAccount />
            </TabPanel>
        </Tabs>
    )
}
