// Refresh the Hugging Face download counts; the numbers in the HTML are the fallback.
// data-hf-dataset holds one or more dataset ids, separated by spaces, and shows their total.
(function () {
    "use strict";

    if (!("fetch" in window)) {
        return;
    }

    function downloads(id) {
        return fetch("https://huggingface.co/api/datasets/" + id + "?expand=downloadsAllTime", {
            credentials: "omit"
        }).then(function (response) {
            if (!response.ok) {
                throw new Error("Hugging Face request failed");
            }
            return response.json();
        }).then(function (data) {
            if (!Number.isFinite(data.downloadsAllTime)) {
                throw new Error("No download count");
            }
            return data.downloadsAllTime;
        });
    }

    document.querySelectorAll("[data-hf-dataset]").forEach(function (node) {
        Promise.all(node.dataset.hfDataset.split(" ").map(downloads)).then(function (counts) {
            var total = counts.reduce(function (sum, count) { return sum + count; }, 0);
            node.textContent = total.toLocaleString("en-US");
        }).catch(function () {
            // Keep the fallback number.
        });
    });
}());
