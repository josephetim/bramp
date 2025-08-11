export const mockTransactionGroups = [
    {
      date: "Jan 16, 2025",
      items: [
        {
          type: "Swap",
          status: "Successful",
          amount: "-0.000004 BTC",
          dateTime: "Jan 16, 2025  12:30pm",
        },
        {
          type: "Deposit",
          status: "Successful",
          amount: "+0.00349 BTC",
          dateTime: "Jan 16, 2025  2:45pm",
        },
        {
          type: "Transfer",
          status: "Failed",
          amount: "+0.00100 BTC",
          dateTime: "Jan 16, 2025  4:10pm",
        },
      ],
    },
    {
      date: "Jan 15, 2025",
      items: [
        {
          type: "Swap",
          status: "Successful",
          amount: "-0.000021 BTC",
          dateTime: "Jan 15, 2025  11:00am",
        },
        {
          type: "Deposit",
          status: "Successful",
          amount: "+0.00231 BTC",
          dateTime: "Jan 15, 2025  6:15pm",
        },
      ],
    },
    {
      date: "Jan 10, 2025",
      items: [
        {
          type: "Transfer",
          status: "Failed",
          amount: "+0.00099 BTC",
          dateTime: "Jan 10, 2025  9:00am",
        },
      ],
    },
  ];