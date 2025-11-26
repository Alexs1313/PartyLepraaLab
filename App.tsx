import Partylepraalabstck from './PartyLepraaLabSrc/partylepraalabnav/Partylepraalabstck';
import Partylepraalabldr from './PartyLepraaLabSrc/partylepraalabcmpnts/Partylepraalabldr';
import { ContextProvider } from './PartyLepraaLabSrc/partylepraalabstr/partylepraalabmuscntx';
import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';

const App = () => {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true);
    }, 6000);
  }, []);

  return (
    <NavigationContainer>
      <ContextProvider>
        {isLoading ? <Partylepraalabstck /> : <Partylepraalabldr />}
      </ContextProvider>
    </NavigationContainer>
  );
};

export default App;
