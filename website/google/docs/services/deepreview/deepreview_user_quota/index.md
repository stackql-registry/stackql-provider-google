--- 
title: deepreview_user_quota
hide_title: false
hide_table_of_contents: false
keywords:
  - deepreview_user_quota
  - deepreview
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the deepreview_user_quota resource in the google deepreview service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>deepreview_user_quota</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="deepreview_user_quota" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.deepreview.deepreview_user_quota" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_user_quota"
    values={[
        { label: 'get_user_quota', value: 'get_user_quota' }
    ]}
>
<TabItem value="get_user_quota">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Identifier. Resource name of the singleton user quota (`userQuota`).</td>
</tr>
<tr>
    <td><CopyableCode code="bonusReviewCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Remaining non-expiring bonus free-tier review credits. Bonus credits are consumed only after the rolling 7-day weekly allowance is exhausted and are included in `remaining_review_count`.</td>
</tr>
<tr>
    <td><CopyableCode code="customLimitEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Whether a custom per-user quota override is active for this user.</td>
</tr>
<tr>
    <td><CopyableCode code="maxReviewCountPerWeek" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Maximum free-tier reviews allowed per rolling 7-day window.</td>
</tr>
<tr>
    <td><CopyableCode code="nextAvailableTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when the next review quota slot becomes available if `remaining_review_count` is 0; unset when quota is currently available.</td>
</tr>
<tr>
    <td><CopyableCode code="remainingReviewCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Total remaining free-tier reviews currently available, combining the remaining rolling 7-day weekly allowance and any non-expiring bonus credits (`max(0, max_review_count_per_week - used_review_count) + bonus_review_count`).</td>
</tr>
<tr>
    <td><CopyableCode code="usedReviewCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of free-tier reviews used in the past 7 days.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get_user_quota"><CopyableCode code="get_user_quota" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td></td>
    <td>Retrieves the review quota limits and sliding-window usage for the authenticated caller.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_user_quota"
    values={[
        { label: 'get_user_quota', value: 'get_user_quota' }
    ]}
>
<TabItem value="get_user_quota">

Retrieves the review quota limits and sliding-window usage for the authenticated caller.

```sql
SELECT
name,
bonusReviewCount,
customLimitEnabled,
maxReviewCountPerWeek,
nextAvailableTime,
remainingReviewCount,
usedReviewCount
FROM google.deepreview.deepreview_user_quota
;
```
</TabItem>
</Tabs>
