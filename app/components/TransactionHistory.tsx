import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Modal from 'react-native-modal';
import { responsiveFontSize as rf, responsiveWidth as rw } from 'react-native-responsive-dimensions';
import { getAllTokensTransactionHistory, getAllUtilitiesTransactionHistory, getCompleteTransactionHistory } from '../api/services/walletService';
import CategoriesSelector from './CategoriesPicker';
import DateRangeSelector from './DateRangeSelector';
import { GoBack, NoTransaction } from './Icons';
import StatusPicker from './StatusPicker';
const screenWidth = Dimensions.get('window').width;

// Types
interface TransactionItem {
  type: string;
  status: 'Successful' | 'Failed';
  amount: string;
  dateTime: string;
}

interface TransactionGroup {
  date: string;
  items: TransactionItem[];
}

interface Props {
  title?: string;
  transactionGroups?: TransactionGroup[];
  type?: string;
}

const TransactionHistory: React.FC<Props> = ({ title, transactionGroups, type }) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  
  const formattedDate = `${year}-${month}-${day}`;
  const formatted = `${now.toLocaleString('en-US', { month: 'long' })} ${now.getFullYear()}`;
  
    const [isMonthYearPickerVisible, setIsMonthYearPickerVisible] = useState(false);
    const [isCategoriesModalVisible, setIsCategoriesModalVisible] = useState(false);
    const [isStatusModalVisible, setIsStatusModalVisible] = useState(false)
    const params = useLocalSearchParams();
    const [date, setDate] =useState(formatted)
    const [category, setCategory] =useState(null)
    const [status, setStatus] =useState(null)
    const [transactionData, setTransactionData] = useState()
    const [fromDate, setFromDate] = useState(convertMonthYearToDate(formatted)); // Beginning of current month
    const [toDate, setToDate] = useState(formattedDate);
    const [transactionType, setTransactionType] = useState('all')


// Modified handleDateRange function
const handleDateRange = (val) => {
  if (val.mode === 'range') {
    // For range mode, use start to end
    setFromDate(convertMonthYearToDate(val.data.start));
    setToDate(getMonthEnd(val.data.end));
    setDate(`${val.data.start} - ${val.data.end}`);
  } else {
    // Single month selection
    setDate(val.data);
    
    if (isCurrentMonth(val.data)) {
      // Current month: from beginning of month to current date
      setFromDate(convertMonthYearToDate(val.data)); // First day of month
      setToDate(formattedDate); // Current date
    } else {
      // Past month: from beginning to end of that month
      setFromDate(convertMonthYearToDate(val.data)); // First day of month
      setToDate(getMonthEnd(val.data)); // Last day of month
    }
  }
};

// Helper function to check if a month/year is the current month
function isCurrentMonth(monthYear) {
  const [month, year] = monthYear.split(' ');
  const currentMonth = now.toLocaleString('en-US', { month: 'long' });
  const currentYear = now.getFullYear().toString();
  return month === currentMonth && year === currentYear;
}

  function transformApiResponse(apiData) {
    const grouped = {};
  
    apiData.forEach((tx) => {
      // Split the full date into date and time parts
      const [datePart, timePart] = tx.date.split(", ").length === 3
        ? [`${tx.date.split(", ")[0]} ${tx.date.split(", ")[1]}`, tx.date.split(", ")[2]]
        : [tx.date.split(", ")[0], tx.date.split(", ")[1]];
  
      const cleanDate = datePart; // e.g., "Jun 30, 2025"
      const dateTime = `${cleanDate}  ${timePart}`; // e.g., "Jun 30, 2025  2:30 AM"
  
      if (!grouped[cleanDate]) {
        grouped[cleanDate] = [];
      }
  
      grouped[cleanDate].push({
        type: tx.type,
        status: tx.status,
        amount: tx.amount,
        dateTime,
      });
    });
  
    // Convert grouped object to array
    const result = Object.keys(grouped).map((date) => ({
      date,
      items: grouped[date],
    }));
  
    return result;
  }

  function convertMonthYearToDate(monthYear) {
    const months = {
      'January': '01', 'February': '02', 'March': '03',
      'April': '04', 'May': '05', 'June': '06',
      'July': '07', 'August': '08', 'September': '09',
      'October': '10', 'November': '11', 'December': '12'
    };
    
    const [month, year] = monthYear.split(' ');
    
    if (!months[month] || !year) {
      throw new Error("Invalid date format");
    }
    
    return `${year}-${months[month]}-01`;
  }
  

  function getMonthEnd(monthYear) {
    const months = {
      'January': '01', 'February': '02', 'March': '03',
      'April': '04', 'May': '05', 'June': '06',
      'July': '07', 'August': '08', 'September': '09',
      'October': '10', 'November': '11', 'December': '12'
    };
    
    const daysInMonth = {
      'January': 31, 'February': 28, 'March': 31,
      'April': 30, 'May': 31, 'June': 30,
      'July': 31, 'August': 31, 'September': 30,
      'October': 31, 'November': 30, 'December': 31
    };
    
    const [month, year] = monthYear.split(' ');
    
    if (!months[month] || !year) {
      throw new Error("Invalid date format");
    }
    
    // Check for leap year and adjust February
    const isLeapYear = (parseInt(year) % 4 === 0 && parseInt(year) % 100 !== 0) || (parseInt(year) % 400 === 0);
    const lastDay = month === 'February' && isLeapYear ? 29 : daysInMonth[month];
    
    return `${year}-${months[month]}-${String(lastDay).padStart(2, '0')}`;
  }

  


      const handleGetTransactionHistory = async ()=> {
        const dataToSend = handleDataToSend(category, status)
        const activitiesDataToSend = handleActivitiesDataToSend(status)

        console.log(dataToSend)
        console.log("activities",activitiesDataToSend)

        if (params.option === 'utilities') {
          console.log(dataToSend)
          try {
            const response = await getAllUtilitiesTransactionHistory(dataToSend)
            const data = transformApiResponse(response.data.transactions);
            console.log(data)
            setTransactionData(data)
    
          } catch (error) {
              console.log(error)
          }
        } else if (params.option === "asset") {
          try {
            const response = await getAllTokensTransactionHistory(dataToSend)
            const data = transformApiResponse(response.data.transactions);
            console.log(data)
            setTransactionData(data)
    
          } catch (error) {
              console.log(error)
          }
        } else if (type === "activities"){
          console.log("Activities Loading...")
          try {
            const response = await getCompleteTransactionHistory(activitiesDataToSend)
            const data = transformApiResponse(response.data.transactions);
            console.log(data)
            setTransactionData(data)
    
          } catch (error) {
              console.log(error)
          }
        }

      }
      
      const handleDataToSend = (type = null, status = null) => {
        const baseData = {
          dateFrom: fromDate,  // Earlier date (fixed the order)
          dateTo: toDate,      // Later date (fixed the order)
          limit: 20,
          sortOrder: "desc"
        };
      
        if (type === null && status === null) {
          return baseData;
        } else if (type === null && status !== null) {
          return {
            ...baseData,
            status: status.toLowerCase()
          };
        } else if (type !== null && status === null) {
          return {
            ...baseData,
            utilityType: type.toLowerCase()
          };
        } else if (type !== null && status !== null) {
          return {
            ...baseData,
            status: status.toLowerCase(),
            utilityType: type.toLowerCase()
          };
        }
      };
      
      const handleActivitiesDataToSend = (status) => {
        const baseData = {
          "dateFrom": fromDate,            
          "dateTo": toDate,               
          "transactionType": transactionType,             
          "limit": 20,                          // Optional: Items per page (default: 20, max: 100)
          "sortOrder": "desc"                   
        }

        if (status !== null) {
          return {
            ...baseData,
            status: status.toLowerCase()
          }
        } else {
          return baseData
        }
      }
    
useEffect(() => {
  handleGetTransactionHistory()
}, [category, status, date, fromDate, toDate, type])

  return (
    <ScrollView contentContainerStyle={styles.container}>

        {/* Date Range Picker Modal */}
        <Modal onBackdropPress={() => setIsMonthYearPickerVisible(false)} isVisible={isMonthYearPickerVisible}>
        <DateRangeSelector onClose={() => setIsMonthYearPickerVisible(false)} onConfirm={(val) => {
        console.log('Date confirmed:', val);
        setIsMonthYearPickerVisible(false);
        handleDateRange(val)
}} />
        </Modal>


        {/* Categories Modal */}

        <Modal onBackdropPress={() => setIsCategoriesModalVisible(false)}  isVisible={isCategoriesModalVisible}>
          <CategoriesSelector type={params.option || type} onSelect={(category) => {
            (category === "All Categories" ? setCategory(null) : setCategory(category));
            (params.option === "utilities" ? category === "All Utilities" ? setCategory(null):setCategory(category) : null);
            (type === "activities" ? (category === 'All Categories' ? setTransactionType("all") : setTransactionType(category.toLowerCase())) : null)
            setIsCategoriesModalVisible(false)
            }} onClose={() => setIsCategoriesModalVisible(false)} />
        </Modal>

        {/* Status Modal */}

        <Modal onBackdropPress={() => setIsStatusModalVisible(false)}  isVisible={isStatusModalVisible}>
          <StatusPicker onSelect={(status) => {
            (status === "All Status" ? setStatus(null) : setStatus(status))
            setIsStatusModalVisible(false)}} onClose={() => setIsStatusModalVisible(false)} />
        </Modal>

      {/* Header */}
      <View style={styles.headerRow}>
        <GoBack />
        <Text style={styles.title}>{params.title}</Text>
        <View style={styles.circlePlaceholder} />
      </View>

      {/* Filters */}
      <View style={styles.filtersRow}>
        <TouchableOpacity onPress={() => setIsMonthYearPickerVisible(true)} style={styles.filterButton}>
          <Text style={styles.filterText}>{date}</Text>
        </TouchableOpacity>
      </View>

      

      <View style={styles.filtersRow}>
        <TouchableOpacity onPress={() => setIsCategoriesModalVisible(true)}  style={styles.filterButton}>
          <Text style={styles.filterTextDimmed}>{category ? category : params.option === "utilities" ? "All Utilities": "All Categories"}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsStatusModalVisible(true)}  style={styles.filterButton}>
          <Text style={styles.filterTextDimmed}>{status ? status : "All Status"}</Text>
        </TouchableOpacity>
      </View>

      {/* Transaction Groups */}
      {transactionData?.length === 0 ?  <NoTransaction /> : transactionData?.map((group) => (
        <View key={group.date} style={styles.groupWrapper}>
          <Text style={styles.groupDate}>{group.date}</Text>
          <View style={styles.groupCard}>
            {group.items.map((item, idx) => (
              <View key={idx} style={styles.transactionRow}>
                <View style={styles.transactionColumnLeft}>
                  <Text style={styles.transactionType}>{item.type}</Text>
                  <Text style={[styles.transactionStatus, item.status === 'Successful' ? styles.success : styles.error]}>
                    {item.status}
                  </Text>
                </View>
                <View style={styles.transactionColumnRight}>
                  <Text style={styles.transactionAmount}>{item.amount}</Text>
                  <Text style={styles.transactionDate}>{item.dateTime}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )) }
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: rw(4),
    paddingTop: 40,
    width: screenWidth * 0.95,
    alignSelf: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: rw(4),
  },
  circleIcon: {
    width: rw(6),
    height: rw(6),
    borderRadius: 999,
    borderWidth: 0.5,
    borderColor: '#04080b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tinyBar: {
    width: 6,
    height: 10,
    backgroundColor: '#04080b',
  },
  circlePlaceholder: {
    width: rw(6),
    height: rw(6),
  },
  title: {
    fontSize: rf(2.2),
    fontWeight: '500',
    color: '#04080b',
  },
  filtersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: rw(3),
  },
  filterButton: {
    flex: 1,
    padding: rw(3),
    marginRight: rw(2),
    borderWidth: 0.5,
    borderColor: '#9ca3af',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  filterText: {
    fontSize: rf(1.9),
    color: '#04080b',
  },
  filterTextDimmed: {
    fontSize: rf(1.9),
    color: '#9ca3af',
  },
  groupWrapper: {
    marginBottom: rw(5),
  },
  groupDate: {
    fontSize: rf(1.6),
    color: '#9ca3af',
    marginBottom: rw(2),
  },
  groupCard: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#e0e0e0',
    paddingBottom: rw(2),
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: rw(4),
  },
  transactionColumnLeft: {
    flex: 1,
  },
  transactionColumnRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  transactionType: {
    fontSize: rf(1.8),
    color: '#04080b',
  },
  transactionStatus: {
    fontSize: rf(1.4),
  },
  transactionAmount: {
    fontSize: rf(1.8),
    color: '#04080b',
  },
  transactionDate: {
    fontSize: rf(1.4),
    color: '#9ca3af',
  },
  success: {
    color: '#007337',
  },
  error: {
    color: '#FF2D55',
  },
});

export default TransactionHistory;
