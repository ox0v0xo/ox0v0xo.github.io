fetch("所见.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`加载失败：${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    const output = document.querySelector(".所见");
    const list = document.createElement("div");
    list.className = "所见-list";

    data.forEach((item) => {
      const entry = document.createElement("article");
      entry.className = "所见-item";

      const name = document.createElement("h2");
      name.className = "所见-名字";
      name.textContent = item["名字"] ?? "未命名";

      const details = document.createElement("div");
      details.className = "所见-details";

      const score = document.createElement("span");
      score.className = "所见-评分";
      score.textContent = `评分 ${item["评分"] ?? "-"}`;

      const time = document.createElement("time");
      time.className = "所见-时间";
      time.textContent = item["时间"] ?? "";
      if (item["时间"]) {
        time.dateTime = item["时间"];
      }

      const type = document.createElement("span");
      type.className = "所见-类型";
      type.textContent = item["类型"] ?? "未分类";

      details.append(score, time, type);
      entry.append(name, details);
      list.append(entry);
    });

    output.replaceChildren(list);
  })
  .catch((error) => {
    document.querySelector(".所见").textContent = error.message;
  });
