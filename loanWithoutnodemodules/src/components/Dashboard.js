import React, { useEffect, useState } from "react";
import { getMyAccount } from "../services/Api";
import { useNavigate } from "react-router-dom";
import TransactionForm from "./TransactionForm";
import InterestChecker from "./InterestChecker";
import LoanForm from "./LoanForm";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Tabs,
  Tab,
  AppBar,
} from "@mui/material";

export default function Dashboard({ token, onLogout }) {
  const [account, setAccount] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();

  const refreshAccount = async () => {
    const data = await getMyAccount(token);
    setAccount(data);
  };

  useEffect(() => {
    refreshAccount();
  }, [token]);

  const handleLogoutClick = () => {
    onLogout();
    navigate("/");
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 0:
        return <TransactionForm token={token} onSuccess={refreshAccount} />;
      case 1:
        return <InterestChecker token={token} />;
      case 2:
        return <LoanForm token={token} />;
      default:
        return null;
    }
  };

  return account ? (
    <Box minHeight="100vh" bgcolor="#f0f2f5" p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">Welcome, {account.name}</Typography>
        <Button variant="outlined" color="error" onClick={handleLogoutClick}>
          Logout
        </Button>
      </Box>

      <Card sx={{ maxWidth: 600, margin: "auto", padding: 2 }}>
        <CardContent>
          <Typography variant="body1">Account #: {account.account_number}</Typography>
          <Typography variant="body1">Balance: ₹{account.balance}</Typography>
          <Typography variant="body1">Type: {account.account_type}</Typography>
        </CardContent>
      </Card>

      <Box mt={4} maxWidth={600} margin="auto">
        <AppBar position="static" color="default">
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            variant="fullWidth"
            indicatorColor="primary"
            textColor="primary"
          >
            <Tab label="Transaction" />
            <Tab label="Check Interest" />
            <Tab label="Apply for Loan" />
          </Tabs>
        </AppBar>
        <Card sx={{ mt: 2, padding: 2 }}>{renderTabContent()}</Card>
      </Box>
    </Box>
  ) : (
    <Typography align="center" mt={5}>
      Loading account...
    </Typography>
  );
}
