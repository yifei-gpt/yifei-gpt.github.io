// Refresh the Hugging Face download counts; the numbers in the HTML are the fallback.
(function () {
    "use strict";

    if (!("fetch" in window)) {
        return;
    }

    document.querySelectorAll("[data-hf-dataset]").forEach(function (node) {
        var url = "https://huggingface.co/api/datasets/" + node.dataset.hfDataset + "?expand=downloadsAllTime";

        fetch(url, { credentials: "omit" }).then(function (response) {
            if (!response.ok) {
                throw new Error("Hugging Face request failed");
            }
            return response.json();
        }).then(function (data) {
            if (Number.isFinite(data.downloadsAllTime)) {
                node.textContent = data.downloadsAllTime.toLocaleString("en-US");
            }
        }).catch(function () {
            // Keep the fallback number.
        });
    });
}());
