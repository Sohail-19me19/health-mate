"use client";

import { useState } from "react";
import { useCreateHealthReport } from "@/api/reports/queries";
import { App, Button, Form, InputNumber, Upload, Card } from "antd";
import {
  UploadOutlined,
  HeartOutlined,
  FileImageOutlined,
} from "@ant-design/icons";
import type { UploadFile } from "antd";
import { useRouter } from "next/navigation";
import { HiHeart } from "react-icons/hi";

const CreateHealthReportForm = () => {
  const [form] = Form.useForm();
  const { mutateAsync: createReport, isPending } = useCreateHealthReport();
  const { message } = App.useApp();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const router = useRouter();

  const handleSubmit = async (values: any) => {
    try {
      if (!fileList.length) {
        message.error("Please upload a report image");
        return;
      }

      const reportData = {
        bloodPressureSystolic: values.bloodPressureSystolic,
        bloodPressureDiastolic: values.bloodPressureDiastolic,
        sugarLevel: values.sugarLevel,
        weight: values.weight,
        age: values.age,
        reportImage: fileList[0].originFileObj as File,
      };

      const report = await createReport(reportData);
      message.success(
        "Health report created successfully! AI review is being generated..."
      );
      form.resetFields();
      setFileList([]);
      router.push(`/reports/${report.id}`);
    } catch (error: any) {
      message.error(error.message || "Failed to create health report");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg">
                <HiHeart className="text-4xl text-white" />
              </div>
            </div>
            <h1 className="mb-2 text-4xl font-extrabold text-gray-800 md:text-5xl">
              Create Health Report
            </h1>
            <p className="text-lg text-gray-600">
              Add your health data and upload your report image for AI-powered
              analysis
            </p>
          </div>

          {/* Form Card */}
          <Card className="border-0 shadow-xl">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              autoComplete="off"
              className="w-full"
            >
              <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <Form.Item
                  label={
                    <span className="text-base font-semibold text-gray-700">
                      Systolic Blood Pressure (mmHg)
                    </span>
                  }
                  name="bloodPressureSystolic"
                  rules={[
                    {
                      required: true,
                      message: "Please enter systolic pressure",
                    },
                    { type: "number", min: 70, max: 250 },
                  ]}
                >
                  <InputNumber
                    className="w-full"
                    placeholder="120"
                    min={70}
                    max={250}
                    size="large"
                    style={{ width: "100%" }}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-base font-semibold text-gray-700">
                      Diastolic Blood Pressure (mmHg)
                    </span>
                  }
                  name="bloodPressureDiastolic"
                  rules={[
                    {
                      required: true,
                      message: "Please enter diastolic pressure",
                    },
                    { type: "number", min: 40, max: 150 },
                  ]}
                >
                  <InputNumber
                    className="w-full"
                    placeholder="80"
                    min={40}
                    max={150}
                    size="large"
                    style={{ width: "100%" }}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-base font-semibold text-gray-700">
                      Blood Sugar Level (mg/dL)
                    </span>
                  }
                  name="sugarLevel"
                  rules={[
                    {
                      required: true,
                      message: "Please enter blood sugar level",
                    },
                    { type: "number", min: 20, max: 600 },
                  ]}
                >
                  <InputNumber
                    className="w-full"
                    placeholder="100"
                    min={20}
                    max={600}
                    size="large"
                    style={{ width: "100%" }}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-base font-semibold text-gray-700">
                      Weight (kg)
                    </span>
                  }
                  name="weight"
                  rules={[
                    { required: true, message: "Please enter weight" },
                    { type: "number", min: 20, max: 300 },
                  ]}
                >
                  <InputNumber
                    className="w-full"
                    placeholder="70"
                    min={20}
                    max={300}
                    size="large"
                    style={{ width: "100%" }}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="text-base font-semibold text-gray-700">
                      Age
                    </span>
                  }
                  name="age"
                  className="md:col-span-2"
                  rules={[
                    { required: true, message: "Please enter age" },
                    { type: "number", min: 1, max: 120 },
                  ]}
                >
                  <InputNumber
                    className="w-full"
                    placeholder="30"
                    min={1}
                    max={120}
                    size="large"
                    style={{ width: "100%" }}
                  />
                </Form.Item>
              </div>

              <Form.Item
                label={
                  <span className="flex items-center gap-2 text-base font-semibold text-gray-700">
                    <FileImageOutlined className="text-blue-500" />
                    Report Image
                  </span>
                }
                required
                help={
                  <span className="text-gray-500">
                    Upload your health report image (Max 10MB). Supports JPEG,
                    PNG, WebP
                  </span>
                }
              >
                <Upload
                  fileList={fileList}
                  onChange={({ fileList }) => setFileList(fileList)}
                  beforeUpload={() => false}
                  maxCount={1}
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  listType="picture-card"
                >
                  <div className="flex flex-col items-center justify-center">
                    <UploadOutlined className="mb-2 text-3xl text-gray-400" />
                    <div className="text-gray-600">Upload Image</div>
                  </div>
                </Upload>
              </Form.Item>

              <Form.Item className="mt-8">
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isPending}
                  className="h-12 w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-base font-semibold shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                  size="large"
                  icon={<HeartOutlined />}
                >
                  {isPending
                    ? "Creating Report & Generating AI Review..."
                    : "Create Health Report"}
                </Button>
              </Form.Item>
            </Form>
          </Card>

          {/* Info Card */}
          <Card className="mt-6 border-0 bg-gradient-to-r from-blue-50 to-purple-50 shadow-md">
            <div className="flex items-start gap-4">
              <HeartOutlined className="mt-1 text-2xl text-blue-600" />
              <div>
                <h3 className="mb-2 font-semibold text-gray-800">
                  AI-Powered Analysis
                </h3>
                <p className="text-sm text-gray-600">
                  Once you submit your report, our AI will analyze both your
                  health data and the uploaded report image to provide
                  comprehensive insights and recommendations tailored to your
                  health profile.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateHealthReportForm;
