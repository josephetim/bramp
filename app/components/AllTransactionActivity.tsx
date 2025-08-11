import TransactionHistory from "@/app/components/TransactionHistory";
import { View } from "react-native";

const AllTransactionActivity = () => {

return (
    <View>
        <TransactionHistory type="activities" />
    </View>
)
}

export default AllTransactionActivity;