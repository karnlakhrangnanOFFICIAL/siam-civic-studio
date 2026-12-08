import React, { useState } from "react";
import {
  Check,
  Clock,
  Edit3,
  FileText,
  Image as ImageIcon,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { DOCUMENTARY_SCENES, DocumentaryScene } from "../data/documentaryScript";

interface DocumentaryEditorToolsProps {
  sceneImages: Record<string, string>; // sceneId -> imageUrl
  onUpdateSceneImage: (sceneId: string, url: string) => void;
  sceneTexts: Record<string, string>; // sceneId -> titleTh
  onUpdateSceneTitle: (sceneId: string, titleTh: string) => void;
  onResetAll: () => void;
}

export const DocumentaryEditorTools: React.FC<DocumentaryEditorToolsProps> = ({
  sceneImages,
  onUpdateSceneImage,
  sceneTexts,
  onUpdateSceneTitle,
  onResetAll,
}) => {
  const [selectedSceneId, setSelectedSceneId] = useState<string>(
    DOCUMENTARY_SCENES[0].id
  );
  const [activeTab, setActiveTab] = useState<"images" | "texts" | "presets">("images");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const activeScene =
    DOCUMENTARY_SCENES.find((s) => s.id === selectedSceneId) ||
    DOCUMENTARY_SCENES[0];

  const handlePresetSelect = (imgUrl: string, label: string) => {
    onUpdateSceneImage(activeScene.id, imgUrl);
    setSuccessMsg(`เปลี่ยนภาพประจำบทที่ ${activeScene.index} เป็น "${label}" สำเร็จ`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleQuickTitle = (newTitle: string) => {
    onUpdateSceneTitle(activeScene.id, newTitle);
    setSuccessMsg(`อัปเดตหัวข้อบทที่ ${activeScene.index} สำเร็จ`);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <section id="editor-tools" className="border-t border-[#e2e4e9]/10 py-10">
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-tabular text-[11px] font-medium tracking-[0.14em] text-[#e2e4e9]/50 uppercase">
            Documentary Control Hub · Advanced Editor Tools
          </p>
          <h2 className="font-display-tech mt-1.5 text-2xl font-bold text-[#e2e4e9] sm:text-3xl [text-wrap:balance]">
            เครื่องมือปรับแต่งสารคดีและจัดการเนื้อหา
          </h2>
          <p className="mt-1 text-sm text-[#e2e4e9]/65">
            ปรับเปลี่ยนภาพประกอบหลัก หัวข้อบท และเลือกสลับภาพตัวละคร/สถาบันได้อย่างสะดวกสบาย
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onResetAll();
            setSuccessMsg("รีเซ็ตค่าเริ่มต้นทั้งหมดเรียบร้อยแล้ว");
            setTimeout(() => setSuccessMsg(null), 3000);
          }}
          className="inline-flex items-center gap-1.5 rounded border border-rose-500/35 bg-[#16181d] px-3.5 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/12 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>รีเซ็ตค่าเริ่มต้นทั้งหมด</span>
        </button>
      </div>

      {successMsg && (
        <div className="mb-6 flex items-center gap-2 rounded border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-300">
          <Check className="h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Chapter Selector List */}
        <div className="lg:col-span-4 rounded border border-[#e2e4e9]/12 bg-[#16181d] p-4 space-y-2">
          <p className="font-tabular text-[11px] font-semibold text-[#e2e4e9]/50 px-1 uppercase tracking-[0.14em]">
            เลือกบทที่ต้องการแก้ไข (6 Chapters)
          </p>
          <div className="space-y-1.5">
            {DOCUMENTARY_SCENES.map((scene) => {
              const isSelected = scene.id === selectedSceneId;
              const currentTitle = sceneTexts[scene.id] || scene.titleTh;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSelectedSceneId(scene.id)}
                  className={`w-full flex items-center justify-between rounded-sm border p-3 text-left text-xs transition-colors ${
                    isSelected
                      ? "border-[#3b82f6] bg-[#3b82f6]/15 text-white font-semibold"
                      : "border-[#e2e4e9]/10 bg-[#0c0d0f] text-[#e2e4e9]/80 hover:border-[#e2e4e9]/25"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-tabular text-[11px] opacity-70">
                      0{scene.index} · {scene.startSec.toFixed(1)}s – {scene.endSec.toFixed(1)}s
                    </div>
                    <div className="mt-0.5 truncate font-medium">{currentTitle}</div>
                  </div>
                  <Clock className="h-3.5 w-3.5 opacity-60 shrink-0 ml-2" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Chapter Editor Panel */}
        <div className="lg:col-span-8 rounded border border-[#e2e4e9]/12 bg-[#16181d] p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e4e9]/10 pb-4">
            <div>
              <span className="font-tabular text-xs font-semibold text-[#3b82f6]">
                กำลังแก้ไขบทที่ 0{activeScene.index} ({activeScene.startSec.toFixed(1)}s – {activeScene.endSec.toFixed(1)}s)
              </span>
              <h3 className="text-base font-semibold text-[#e2e4e9] mt-0.5">
                {sceneTexts[activeScene.id] || activeScene.titleTh}
              </h3>
            </div>

            <div className="flex items-center gap-1 rounded border border-[#e2e4e9]/10 bg-[#0c0d0f] p-1">
              <button
                type="button"
                onClick={() => setActiveTab("images")}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === "images"
                    ? "bg-[#3b82f6] text-white"
                    : "text-[#e2e4e9]/60 hover:text-[#e2e4e9]"
                }`}
              >
                <ImageIcon className="inline-block h-3.5 w-3.5 mr-1" />
                <span>ภาพประกอบ</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("texts")}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === "texts"
                    ? "bg-[#3b82f6] text-white"
                    : "text-[#e2e4e9]/60 hover:text-[#e2e4e9]"
                }`}
              >
                <FileText className="inline-block h-3.5 w-3.5 mr-1" />
                <span>หัวข้อและเนื้อหา</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("presets")}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === "presets"
                    ? "bg-[#3b82f6] text-white"
                    : "text-[#e2e4e9]/60 hover:text-[#e2e4e9]"
                }`}
              >
                <Sparkles className="inline-block h-3.5 w-3.5 mr-1" />
                <span>ภาพทางการ (1, 2, 3)</span>
              </button>
            </div>
          </div>

          {activeTab === "images" && (
            <div className="space-y-4">
              <label className="block text-xs font-semibold text-[#e2e4e9]">
                เปลี่ยน URL ภาพประกอบสำหรับบทนี้
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={sceneImages[activeScene.id] || ""}
                  onChange={(e) => onUpdateSceneImage(activeScene.id, e.target.value)}
                  placeholder="ใส่ลิงก์ภาพ หรือเลือกจากภาพทางการด้านบน..."
                  className="w-full rounded border border-[#e2e4e9]/15 bg-[#0c0d0f] px-3.5 py-2.5 text-xs text-[#e2e4e9] placeholder-[#e2e4e9]/35 focus:border-[#3b82f6] focus:outline-none"
                />
              </div>
              <div className="rounded border border-[#e2e4e9]/10 bg-[#0c0d0f] p-4 text-xs text-[#e2e4e9]/65 space-y-2">
                <p className="font-semibold text-[#e2e4e9]">คำแนะนำการใช้งาน:</p>
                <p>
                  คุณสามารถสลับใช้ภาพทางการทั้ง 3 ไฟล์ (1.png รัฐสภา, 2.png คณะรัฐบาล, 3.png ศาล) ได้ทันทีจากแท็บ &quot;ภาพทางการ (1, 2, 3)&quot; ด้านบน
                </p>
              </div>
            </div>
          )}

          {activeTab === "texts" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#e2e4e9] mb-1.5">
                  แก้ไขหัวข้อบทที่แสดงใน Canvas และ Storyboard
                </label>
                <input
                  type="text"
                  value={sceneTexts[activeScene.id] ?? activeScene.titleTh}
                  onChange={(e) => handleQuickTitle(e.target.value)}
                  className="w-full rounded border border-[#e2e4e9]/15 bg-[#0c0d0f] px-3.5 py-2.5 text-sm font-medium text-[#e2e4e9] focus:border-[#3b82f6] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#e2e4e9] mb-1.5">
                  บทสรุปประเด็นสำคัญ (Key Takeaway)
                </label>
                <div className="rounded border border-[#e2e4e9]/10 bg-[#0c0d0f] p-3 text-xs text-[#e2e4e9]/75">
                  {activeScene.keyTakeaway}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#e2e4e9] mb-1.5">
                  ข้อความบทบรรยาย (Script Excerpt)
                </label>
                <div className="rounded border border-[#e2e4e9]/10 bg-[#0c0d0f] p-3 text-xs leading-relaxed text-[#e2e4e9]/75 max-h-32 overflow-y-auto">
                  {activeScene.scriptExcerpt}
                </div>
              </div>
            </div>
          )}

          {activeTab === "presets" && (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#e2e4e9]">
                เลือกภาพหลัก 3 ไฟล์ (1.png รัฐสภา, 2.png คณะรัฐบาล, 3.png ศาล) กำหนดให้บทที่ 0{activeScene.index}:
              </p>
              <div className="grid grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => handlePresetSelect("/assets/aistudio/1_df113e9c.png", "1.png (รัฐสภา)")}
                  className="group rounded border border-[#e2e4e9]/12 bg-[#0c0d0f] p-3 text-center hover:border-[#3b82f6] transition-colors space-y-2"
                >
                  <img
                    src="/assets/aistudio/1_df113e9c.png"
                    alt="รัฐสภา"
                    className="mx-auto h-24 rounded-sm object-contain group-hover:scale-105 transition-transform"
                  />
                  <div className="text-xs font-semibold text-[#e2e4e9]">1.png · รัฐสภา</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePresetSelect("/assets/aistudio/2_73d7cda0.png", "2.png (คณะรัฐบาล)")}
                  className="group rounded border border-[#e2e4e9]/12 bg-[#0c0d0f] p-3 text-center hover:border-[#3b82f6] transition-colors space-y-2"
                >
                  <img
                    src="/assets/aistudio/2_73d7cda0.png"
                    alt="คณะรัฐบาล"
                    className="mx-auto h-24 rounded-sm object-contain group-hover:scale-105 transition-transform"
                  />
                  <div className="text-xs font-semibold text-[#e2e4e9]">2.png · คณะรัฐบาล</div>
                </button>

                <button
                  type="button"
                  onClick={() => handlePresetSelect("/assets/aistudio/3_2d9b0f6b.png", "3.png (ศาล)")}
                  className="group rounded border border-[#e2e4e9]/12 bg-[#0c0d0f] p-3 text-center hover:border-[#3b82f6] transition-colors space-y-2"
                >
                  <img
                    src="/assets/aistudio/3_2d9b0f6b.png"
                    alt="ศาล"
                    className="mx-auto h-24 rounded-sm object-contain group-hover:scale-105 transition-transform"
                  />
                  <div className="text-xs font-semibold text-[#e2e4e9]">3.png · ศาล</div>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
