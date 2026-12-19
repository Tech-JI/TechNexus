---
aside: false
outline: false
---

# 加入我们

欢迎对技术实践或内容创作感兴趣的同学。零基础也可以从 Workshop 和小任务开始，按兴趣选择参与方向。

<div class="join">
  <h2 id="参与方向">参与方向</h2>
  <div class="roles">
  <article>
    <svg aria-hidden="true" viewBox="0 0 48 48">
      <rect x="17" y="5" width="14" height="25" rx="7" fill="#ffe7ae"/><path d="M11 23a13 13 0 0 0 26 0M24 36v7m-7 0h14M17 14h5m-5 5h5m9-5h-5m5 5h-5"/><path stroke="#c28627" d="M7 13v6M3 15v2m38-4v6m4-4v2"/>
    </svg>
    <h3>Workshop 宣讲</h3>
    <p>参与准备和分享 Linux、Git、Bash 等主题的内容。</p>
  </article>
  <article>
    <svg aria-hidden="true" viewBox="0 0 48 48">
      <path fill="#d5efea" d="M42 16a12 12 0 0 1-15 12L14 41a5 5 0 0 1-7-7l13-13A12 12 0 0 1 34 6l-8 8 1 6 6 1 8-8Z"/><circle cx="11" cy="37" r="1"/><path stroke="#348983" d="M10 6v10M5 11h10m20 23v8m-4-4h8"/>
    </svg>
    <h3>技术维护</h3>
    <p>协助更新现有工具，跟进反馈并排查问题。</p>
  </article>
  <article>
    <svg aria-hidden="true" viewBox="0 0 48 48">
      <path fill="#d5efea" d="M4 24l10-5 10 5v12l-10 6-10-6z"/><path fill="#ffe7ae" d="M24 24l10-5 10 5v12l-10 6-10-6z"/><path fill="white" d="M14 10l10-5 10 5v12l-10 6-10-6z"/><path d="M14 10l10 6 10-6M24 16v12M4 24l10 6 7-4M14 30v12m13-16 7 4 10-6M34 30v12"/>
    </svg>
    <h3>项目开发</h3>
    <p>和团队一起实践从需求讨论到开发与测试的过程。</p>
  </article>
  <article>
    <svg aria-hidden="true" viewBox="0 0 48 48">
      <path d="M9 15h6l4-6h10l4 6h6q4 0 4 4v17q0 4-4 4H9q-4 0-4-4V19q0-4 4-4Z"/><circle cx="24" cy="27" r="9" fill="#ffe7ae"/><path d="M20 27q0-4 4-4M10 20h3"/><path stroke="#c28627" d="M39 3v8m-4-4h8"/>
    </svg>
    <h3>宣传</h3>
    <p>参与「GC 蓝虎」技术部推送的选题、文案、版式设计或活动摄影。</p>
  </article>
  </div>
  <section class="signup">
    <div>
      <h2 id="报名信息">报名信息</h2>
      <p>本轮招募时间和报名方式待公布。</p>
    </div>
    <a href="./announcements">查看技术部公告 <span aria-hidden="true">→</span></a>
  </section>
</div>

<style scoped>
.join h2 { border:0; padding:0; font-size:21px; margin:32px 0 16px; }
.roles { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
.roles article {
  display:grid; grid-template-columns:48px 1fr; align-items:center;
  gap:10px 14px; align-content:start; padding:20px 22px;
  border:1px solid #e7e2da; border-radius:13px; background:white;
  box-shadow:0 3px 8px #34260d09;
}
.roles svg { width:100%; fill:none; stroke:#344754; stroke-width:2.3; stroke-linecap:round; stroke-linejoin:round; }
.roles h3,.signup h2 { margin:0; font-size:18px; line-height:1.5; }
.join p { grid-column:1/-1; margin:0; color:var(--vp-c-text-2); font-size:15px; line-height:1.75; }
.signup {
  margin-top:24px; display:flex; align-items:center; justify-content:space-between;
  flex-wrap:wrap; gap:14px; background:#f6efdf; border-radius:13px; padding:21px 24px;
}
.signup p { margin-top:4px; }
.signup a { color:#774510; padding:9px 14px; border:1px solid #d5b88e; border-radius:8px; background:#fffcf7; text-decoration:none; }
.signup a:hover { border-color:currentColor; background:white; }
.signup span { margin-left:6px; }
@media(max-width:660px){
  .roles { grid-template-columns:1fr; gap:12px; }
  .roles article { grid-template-columns:42px 1fr; padding:17px; gap:6px 12px; }
  .roles svg { grid-row:1/3; align-self:start; }
  .roles p { grid-column:2; }
  .signup { padding:18px; }
}
</style>
