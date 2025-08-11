import { useState } from 'react';
import { getBalance, getDollarValue } from '../api/services/walletService';
import { useAlert } from '../context/AlertContext';

export const useNGNWalletBalance = () => {
  const [assetBalance, setAssetBalance] = useState('');
  const [usdBalance, setUsdBalance] = useState('');
  const [loading, setLoading] = useState(false);
  const {showAlert} = useAlert();
  const fetchBalances = async () => {
    try {
      setLoading(true);
      const response = await getBalance({ types: ['ngnbBalance', 'ngnbBalanceUSD'] });
      const rawAmount = Object.values(response)[0];
      const formattedNGNB = rawAmount.toLocaleString('en-NG', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      setAssetBalance(formattedNGNB);

      const dollarRes = await getDollarValue({ token: 'ngnb', amount: rawAmount });
      const formattedUSD = dollarRes.data.totalValueUSD.toLocaleString('en-NG', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      setUsdBalance(formattedUSD);
    } catch (error: any) {
      console.log(error);
      showAlert?.('error', `${error.message}`, 'Error');
    } finally {
      setLoading(false);
    }
  };

  return {
    assetBalance,
    usdBalance,
    loading,
    fetchBalances,
  };
};
