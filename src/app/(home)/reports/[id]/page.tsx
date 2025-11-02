"use client";

import React from "react";
import { useGetHealthReport } from "@/api/reports/queries";
import {
  App,
  Card,
  Skeleton,
  Button,
  Descriptions,
  Image,
  Tag,
  Space,
  Badge,
  Divider,
} from "antd";
import {
  ArrowLeftOutlined,
  FileTextOutlined,
  EyeOutlined,
  HeartOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import dayjs from "dayjs";

const ReportDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const reportId = params?.id as string;

  const { data: report, isLoading, error } = useGetHealthReport(reportId);

  const formatDate = (date: string) => {
    return dayjs(date).format("MMMM DD, YYYY [at] HH:mm");
  };

  const getBloodPressureStatus = (systolic: number, diastolic: number) => {
    if (systolic < 120 && diastolic < 80) {
      return <Tag color="green">Normal</Tag>;
    } else if (systolic < 130 && diastolic < 80) {
      return <Tag color="blue">Elevated</Tag>;
    } else if (systolic < 140 || diastolic < 90) {
      return <Tag color="orange">High (Stage 1)</Tag>;
    } else {
      return <Tag color="red">High (Stage 2)</Tag>;
    }
  };

  const getSugarLevelStatus = (sugar: number) => {
    if (sugar < 100) {
      return <Tag color="green">Normal</Tag>;
    } else if (sugar < 125) {
      return <Tag color="orange">Pre-diabetic</Tag>;
    } else {
      return <Tag color="red">Diabetic Range</Tag>;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <Skeleton active paragraph={{ rows: 10 }} />
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <Card className="border-0 shadow-xl">
            <div className="py-12 text-center">
              <div className="mb-4 text-6xl">😔</div>
              <h2 className="mb-4 text-2xl font-bold text-gray-800">
                Report Not Found
              </h2>
              <p className="mb-6 text-gray-600">
                The report you're looking for doesn't exist or you don't have
                access to it.
              </p>
              <Link href="/">
                <Button
                  type="primary"
                  icon={<ArrowLeftOutlined />}
                  size="large"
                  className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 border-0 shadow-lg"
                >
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-6">
            <Link href="/">
              <Button
                icon={<ArrowLeftOutlined />}
                className="mb-4 rounded-lg"
                size="large"
              >
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
                <HeartOutlined className="text-2xl text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-gray-800 md:text-4xl">
                  Health Report Details
                </h1>
                <div className="mt-1 flex items-center gap-2 text-gray-600">
                  <CalendarOutlined />
                  <span>{formatDate(report.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Vital Signs Card */}
            <Card
              title={
                <div className="flex items-center gap-2">
                  <HeartOutlined className="text-red-500" />
                  <span className="text-lg font-bold">Vital Signs</span>
                </div>
              }
              className="border-0 shadow-lg"
            >
              <Descriptions column={1} bordered size="middle">
                <Descriptions.Item
                  label={
                    <span className="font-semibold text-gray-700">
                      Blood Pressure
                    </span>
                  }
                >
                  <Space>
                    <span className="text-lg font-bold text-gray-800">
                      {report.bloodPressureSystolic}/
                      {report.bloodPressureDiastolic} mmHg
                    </span>
                    {getBloodPressureStatus(
                      report.bloodPressureSystolic,
                      report.bloodPressureDiastolic
                    )}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item
                  label={
                    <span className="font-semibold text-gray-700">
                      Blood Sugar Level
                    </span>
                  }
                >
                  <Space>
                    <span className="text-lg font-bold text-gray-800">
                      {report.sugarLevel} mg/dL
                    </span>
                    {getSugarLevelStatus(report.sugarLevel)}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item
                  label={
                    <span className="font-semibold text-gray-700">Weight</span>
                  }
                >
                  <span className="text-lg font-bold text-gray-800">
                    {report.weight} kg
                  </span>
                </Descriptions.Item>
                <Descriptions.Item
                  label={
                    <span className="font-semibold text-gray-700">Age</span>
                  }
                >
                  <span className="text-lg font-bold text-gray-800">
                    {report.age} years
                  </span>
                </Descriptions.Item>
              </Descriptions>
            </Card>

            {/* Report Image Card */}
            <Card
              title={
                <div className="flex items-center gap-2">
                  <FileTextOutlined className="text-blue-500" />
                  <span className="text-lg font-bold">Report Image</span>
                </div>
              }
              className="border-0 shadow-lg"
            >
              <div className="flex items-center justify-center rounded-lg bg-gray-50 p-6">
                <Image
                  src={report.reportImageUrl}
                  alt="Health Report"
                  className="rounded-lg shadow-md"
                  preview={{
                    mask: (
                      <div className="flex items-center justify-center gap-2 rounded-lg bg-black/50 px-4 py-2 text-white">
                        <EyeOutlined />
                        <span>View Full Image</span>
                      </div>
                    ),
                  }}
                />
              </div>
            </Card>
          </div>

          {/* AI Review Card */}
          <Card
            className="mt-6 border-0 shadow-xl"
            title={
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
                  <HeartOutlined className="text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold">AI Generated Review</span>
                    <Badge
                      status="processing"
                      text={
                        <span className="text-xs text-gray-500">
                          Powered by Gemini AI
                        </span>
                      }
                    />
                  </div>
                </div>
              </div>
            }
          >
            {report.aiReview &&
            report.aiReview !== "AI review pending..." &&
            !report.aiReview.startsWith("Failed to generate") &&
            report.aiReview !== "Generating AI review..." ? (
              <div className="prose prose-lg max-w-none">
                <div className="whitespace-pre-wrap rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 p-6 text-gray-700 leading-relaxed shadow-inner">
                  {report.aiReview}
                </div>
              </div>
            ) : report.aiReview === "Generating AI review..." ? (
              <div className="py-12 text-center">
                <Skeleton active paragraph={{ rows: 6 }} />
                <p className="mt-4 text-gray-500">
                  <Badge status="processing" />
                  AI review is being generated. Please refresh the page in a few
                  moments.
                </p>
              </div>
            ) : (
              <div className="py-12 text-center">
                <div className="mb-4 text-5xl">🤖</div>
                <p className="text-gray-500">
                  {report.aiReview || "AI review not available"}
                </p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailPage;
