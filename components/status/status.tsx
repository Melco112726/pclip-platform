import { dataStatusLabels, reviewStatusLabels } from "@/lib/data/vocabulary";
import type { DataStatus, ReviewStatus } from "@/types/domain";

export function StatusBadge({ status, label }: { status: DataStatus; label?: string }) {
  return <span className={"status status-" + status}>{label ?? dataStatusLabels[status]}</span>;
}

export function ReviewBadge({ status }: { status: ReviewStatus | null }) {
  if (!status) {
    return (
      <span className="status status-planned" title="尚未记录专家审核状态">
        审核状态：未提供
      </span>
    );
  }
  if (status === "pending") {
    return <span className="status status-demo">{reviewStatusLabels.pending}</span>;
  }
  return <span className="status status-expert">{reviewStatusLabels.reviewed}</span>;
}

export function MissingValue({ label = "暂无数据" }: { label?: string }) {
  return <span className="null-token">{label}</span>;
}

export function EmptyState({ title = "暂无数据", reason }: { title?: string; reason?: string }) {
  return (
    <section className="panel border-dashed">
      <h2 className="text-lg font-semibold">{title}</h2>
      {reason && <p className="mt-2 text-secondary">{reason}</p>}
    </section>
  );
}

export function PlannedIntegrations() {
  return (
    <section className="panel text-secondary">
      <h2 className="mb-3 text-lg font-semibold">图片上传与真实 AI 服务</h2>
      <StatusBadge status="planned" />
    </section>
  );
}
