import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import CoinGenerationForm from './CoinGenerationForm';
import CoinGenerationHistory from './CoinGenerationHistory';
const CoinMain = () => {
    return (
        <Tabs>
            <TabList>
                <Tab>Coin Generation</Tab>
                <Tab>Generation History</Tab>
            </TabList>

            <TabPanel>
                <CoinGenerationForm />
            </TabPanel>
            <TabPanel>
                <CoinGenerationHistory />
            </TabPanel>

        </Tabs>
    );
};

export default CoinMain;