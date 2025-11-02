"use client";

import React from "react";
import { useGetHealthReports } from "@/api/reports/queries";
import { App, Card, List, Skeleton, Button, Empty, Badge } from "antd";
import {
  FileTextOutlined,
  PlusOutlined,
  CalendarOutlined,
  HeartOutlined,
  RiseOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import Link from "next/link";
import dayjs from "dayjs";

const Home = () => {
  const { data: reports, isLoading } = useGetHealthReports();
  const router = useRouter();

  const totalReports = reports?.length || 0;

  const formatDate = (date: string) => {
    return dayjs(date).format("MMM DD, YYYY");
  };

  const monthlyReports =
    reports?.filter(
      (report) =>
        dayjs(report.createdAt).month() === dayjs().month() &&
        dayjs(report.createdAt).year() === dayjs().year()
    ).length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="mb-2 text-4xl font-extrabold text-gray-800 md:text-5xl">
                Health Dashboard
              </h1>
              <p className="text-lg text-gray-600">
                Track your wellness journey with AI-powered insights
              </p>
            </div>
            <Link href="/add-report">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                size="large"
                className="h-12 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 border-0 px-8 text-base font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Add New Report
              </Button>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-8">
            <Card
              className="border-0 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              styles={{ body: { padding: "24px" } }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="mb-2 text-sm font-medium text-gray-600">
                    Total Reports
                  </p>
                  <div className="text-4xl font-bold text-blue-600">
                    {isLoading ? (
                      <Skeleton.Button active size="large" />
                    ) : (
                      totalReports
                    )}
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    All time health records
                  </p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <FileTextOutlined className="text-3xl text-blue-600" />
                </div>
              </div>
            </Card>

            <Card
              className="border-0 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              styles={{ body: { padding: "24px" } }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="mb-2 text-sm font-medium text-gray-600">
                    This Month
                  </p>
                  <div className="text-4xl font-bold text-green-600">
                    {isLoading ? (
                      <Skeleton.Button active size="large" />
                    ) : (
                      monthlyReports
                    )}
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Reports this month
                  </p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CalendarOutlined className="text-3xl text-green-600" />
                </div>
              </div>
            </Card>

            <Card
              className="border-0 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              styles={{ body: { padding: "24px" } }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="mb-2 text-sm font-medium text-gray-600">
                    Recent Activity
                  </p>
                  <div className="text-lg font-semibold text-gray-800">
                    {isLoading ? (
                      <Skeleton.Button active />
                    ) : reports && reports.length > 0 ? (
                      formatDate(reports[0].createdAt)
                    ) : (
                      "No reports"
                    )}
                  </div>
                  <p className="mt-2 text-xs text-gray-500">Last report date</p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                  <RiseOutlined className="text-3xl text-purple-600" />
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Reports List */}
        <Card
          className="border-0 shadow-lg"
          title={
            <div className="flex items-center gap-2">
              <HeartOutlined className="text-red-500" />
              <span className="text-xl font-bold text-gray-800">
                Your Health Reports
              </span>
              {!isLoading && reports && reports.length > 0 && (
                <Badge count={reports.length} showZero color="#1890ff" />
              )}
            </div>
          }
        >
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} active paragraph={{ rows: 2 }} />
              ))}
            </div>
          ) : reports && reports.length > 0 ? (
            <List
              dataSource={reports}
              renderItem={(report) => (
                <List.Item
                  className="cursor-pointer rounded-lg border-0 bg-white p-4 transition-all duration-300 hover:scale-[1.02] hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-md"
                  onClick={() => router.push(`/reports/${report.id}`)}
                >
                  <List.Item.Meta
                    avatar={
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 shadow-md">
                        <FileTextOutlined className="text-2xl text-white" />
                      </div>
                    }
                    title={
                      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                        <span className="text-lg font-bold text-gray-800">
                          Health Report
                        </span>
                        <Badge
                          status="success"
                          text={
                            <span className="text-sm text-gray-500">
                              {formatDate(report.createdAt)}
                            </span>
                          }
                        />
                      </div>
                    }
                    description={
                      <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
                        <div className="rounded-lg bg-blue-50 p-3">
                          <p className="mb-1 text-xs font-medium text-gray-600">
                            Blood Pressure
                          </p>
                          <p className="text-sm font-bold text-blue-700">
                            {report.bloodPressureSystolic}/
                            {report.bloodPressureDiastolic} mmHg
                          </p>
                        </div>
                        <div className="rounded-lg bg-green-50 p-3">
                          <p className="mb-1 text-xs font-medium text-gray-600">
                            Sugar Level
                          </p>
                          <p className="text-sm font-bold text-green-700">
                            {report.sugarLevel} mg/dL
                          </p>
                        </div>
                        <div className="rounded-lg bg-purple-50 p-3">
                          <p className="mb-1 text-xs font-medium text-gray-600">
                            Weight
                          </p>
                          <p className="text-sm font-bold text-purple-700">
                            {report.weight} kg
                          </p>
                        </div>
                        <div className="rounded-lg bg-pink-50 p-3">
                          <p className="mb-1 text-xs font-medium text-gray-600">
                            Age
                          </p>
                          <p className="text-sm font-bold text-pink-700">
                            {report.age} years
                          </p>
                        </div>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          ) : (
            <Empty
              description={
                <span className="text-gray-600">
                  No reports yet. Create your first health report!
                </span>
              }
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <Link href="/add-report">
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  size="large"
                  className="mt-4 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 border-0 shadow-lg transition-all duration-300 hover:scale-105"
                >
                  Add Your First Report
                </Button>
              </Link>
            </Empty>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Home;
