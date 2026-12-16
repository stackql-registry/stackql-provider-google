--- 
title: time_series
hide_title: false
hide_table_of_contents: false
keywords:
  - time_series
  - monitoring
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the time_series resource in the google monitoring service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>time_series</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="time_series" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.monitoring.time_series" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="folders_time_series_list"
    values={[
        { label: 'folders_time_series_list', value: 'folders_time_series_list' },
        { label: 'organizations_time_series_list', value: 'organizations_time_series_list' },
        { label: 'projects_time_series_list', value: 'projects_time_series_list' }
    ]}
>
<TabItem value="folders_time_series_list">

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
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Input only. A detailed description of the time series that will be associated with the google.api.MetricDescriptor for the metric. Once set, this field cannot be changed through CreateTimeSeries.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Output only. The associated monitored resource metadata. When reading a time series, this field will include metadata labels that are explicitly named in the reduction. When creating a time series, this field is ignored. (id: MonitoredResourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="metric" /></td>
    <td><code>object</code></td>
    <td>The associated metric. A fully-specified metric used to identify the time series. (id: Metric)</td>
</tr>
<tr>
    <td><CopyableCode code="metricKind" /></td>
    <td><code>string</code></td>
    <td>The metric kind of the time series. When listing time series, this metric kind might be different from the metric kind of the associated metric if this time series is an alignment or reduction of other time series.When creating a time series, this field is optional. If present, it must be the same as the metric kind of the associated metric. If the associated metric's descriptor must be auto-created, then this field specifies the metric kind of the new descriptor and must be either GAUGE (the default) or CUMULATIVE. (METRIC_KIND_UNSPECIFIED, GAUGE, DELTA, CUMULATIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="points" /></td>
    <td><code>array</code></td>
    <td>The data points of this time series. When listing time series, points are returned in reverse time order.When creating a time series, this field must contain exactly one point and the point's type must be the same as the value type of the associated metric. If the associated metric's descriptor must be auto-created, then the value type of the descriptor is determined by the point's type, which must be BOOL, INT64, DOUBLE, or DISTRIBUTION.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>object</code></td>
    <td>The associated monitored resource. Custom metrics can use only certain monitored resource types in their time series data. For more information, see Monitored resources for custom metrics (https://cloud.google.com/monitoring/custom-metrics/creating-metrics#custom-metric-resources). (id: MonitoredResource)</td>
</tr>
<tr>
    <td><CopyableCode code="unit" /></td>
    <td><code>string</code></td>
    <td>The units in which the metric value is reported. It is only applicable if the value_type is INT64, DOUBLE, or DISTRIBUTION. The unit defines the representation of the stored metric values. This field can only be changed through CreateTimeSeries when it is empty.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>The value type of the time series. When listing time series, this value type might be different from the value type of the associated metric if this time series is an alignment or reduction of other time series.When creating a time series, this field is optional. If present, it must be the same as the type of the data in the points field. (VALUE_TYPE_UNSPECIFIED, BOOL, INT64, DOUBLE, STRING, DISTRIBUTION, MONEY)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_time_series_list">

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
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Input only. A detailed description of the time series that will be associated with the google.api.MetricDescriptor for the metric. Once set, this field cannot be changed through CreateTimeSeries.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Output only. The associated monitored resource metadata. When reading a time series, this field will include metadata labels that are explicitly named in the reduction. When creating a time series, this field is ignored. (id: MonitoredResourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="metric" /></td>
    <td><code>object</code></td>
    <td>The associated metric. A fully-specified metric used to identify the time series. (id: Metric)</td>
</tr>
<tr>
    <td><CopyableCode code="metricKind" /></td>
    <td><code>string</code></td>
    <td>The metric kind of the time series. When listing time series, this metric kind might be different from the metric kind of the associated metric if this time series is an alignment or reduction of other time series.When creating a time series, this field is optional. If present, it must be the same as the metric kind of the associated metric. If the associated metric's descriptor must be auto-created, then this field specifies the metric kind of the new descriptor and must be either GAUGE (the default) or CUMULATIVE. (METRIC_KIND_UNSPECIFIED, GAUGE, DELTA, CUMULATIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="points" /></td>
    <td><code>array</code></td>
    <td>The data points of this time series. When listing time series, points are returned in reverse time order.When creating a time series, this field must contain exactly one point and the point's type must be the same as the value type of the associated metric. If the associated metric's descriptor must be auto-created, then the value type of the descriptor is determined by the point's type, which must be BOOL, INT64, DOUBLE, or DISTRIBUTION.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>object</code></td>
    <td>The associated monitored resource. Custom metrics can use only certain monitored resource types in their time series data. For more information, see Monitored resources for custom metrics (https://cloud.google.com/monitoring/custom-metrics/creating-metrics#custom-metric-resources). (id: MonitoredResource)</td>
</tr>
<tr>
    <td><CopyableCode code="unit" /></td>
    <td><code>string</code></td>
    <td>The units in which the metric value is reported. It is only applicable if the value_type is INT64, DOUBLE, or DISTRIBUTION. The unit defines the representation of the stored metric values. This field can only be changed through CreateTimeSeries when it is empty.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>The value type of the time series. When listing time series, this value type might be different from the value type of the associated metric if this time series is an alignment or reduction of other time series.When creating a time series, this field is optional. If present, it must be the same as the type of the data in the points field. (VALUE_TYPE_UNSPECIFIED, BOOL, INT64, DOUBLE, STRING, DISTRIBUTION, MONEY)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_time_series_list">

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
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Input only. A detailed description of the time series that will be associated with the google.api.MetricDescriptor for the metric. Once set, this field cannot be changed through CreateTimeSeries.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>object</code></td>
    <td>Output only. The associated monitored resource metadata. When reading a time series, this field will include metadata labels that are explicitly named in the reduction. When creating a time series, this field is ignored. (id: MonitoredResourceMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="metric" /></td>
    <td><code>object</code></td>
    <td>The associated metric. A fully-specified metric used to identify the time series. (id: Metric)</td>
</tr>
<tr>
    <td><CopyableCode code="metricKind" /></td>
    <td><code>string</code></td>
    <td>The metric kind of the time series. When listing time series, this metric kind might be different from the metric kind of the associated metric if this time series is an alignment or reduction of other time series.When creating a time series, this field is optional. If present, it must be the same as the metric kind of the associated metric. If the associated metric's descriptor must be auto-created, then this field specifies the metric kind of the new descriptor and must be either GAUGE (the default) or CUMULATIVE. (METRIC_KIND_UNSPECIFIED, GAUGE, DELTA, CUMULATIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="points" /></td>
    <td><code>array</code></td>
    <td>The data points of this time series. When listing time series, points are returned in reverse time order.When creating a time series, this field must contain exactly one point and the point's type must be the same as the value type of the associated metric. If the associated metric's descriptor must be auto-created, then the value type of the descriptor is determined by the point's type, which must be BOOL, INT64, DOUBLE, or DISTRIBUTION.</td>
</tr>
<tr>
    <td><CopyableCode code="resource" /></td>
    <td><code>object</code></td>
    <td>The associated monitored resource. Custom metrics can use only certain monitored resource types in their time series data. For more information, see Monitored resources for custom metrics (https://cloud.google.com/monitoring/custom-metrics/creating-metrics#custom-metric-resources). (id: MonitoredResource)</td>
</tr>
<tr>
    <td><CopyableCode code="unit" /></td>
    <td><code>string</code></td>
    <td>The units in which the metric value is reported. It is only applicable if the value_type is INT64, DOUBLE, or DISTRIBUTION. The unit defines the representation of the stored metric values. This field can only be changed through CreateTimeSeries when it is empty.</td>
</tr>
<tr>
    <td><CopyableCode code="valueType" /></td>
    <td><code>string</code></td>
    <td>The value type of the time series. When listing time series, this value type might be different from the value type of the associated metric if this time series is an alignment or reduction of other time series.When creating a time series, this field is optional. If present, it must be the same as the type of the data in the points field. (VALUE_TYPE_UNSPECIFIED, BOOL, INT64, DOUBLE, STRING, DISTRIBUTION, MONEY)</td>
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
    <td><a href="#folders_time_series_list"><CopyableCode code="folders_time_series_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-folders_id"><code>folders_id</code></a></td>
    <td><a href="#parameter-aggregation.alignment_period"><code>aggregation.alignment_period</code></a>, <a href="#parameter-aggregation.cross_series_reducer"><code>aggregation.cross_series_reducer</code></a>, <a href="#parameter-aggregation.group_by_fields"><code>aggregation.group_by_fields</code></a>, <a href="#parameter-aggregation.per_series_aligner"><code>aggregation.per_series_aligner</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-interval.end_time"><code>interval.end_time</code></a>, <a href="#parameter-interval.start_time"><code>interval.start_time</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-secondary_aggregation.alignment_period"><code>secondary_aggregation.alignment_period</code></a>, <a href="#parameter-secondary_aggregation.cross_series_reducer"><code>secondary_aggregation.cross_series_reducer</code></a>, <a href="#parameter-secondary_aggregation.group_by_fields"><code>secondary_aggregation.group_by_fields</code></a>, <a href="#parameter-secondary_aggregation.per_series_aligner"><code>secondary_aggregation.per_series_aligner</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists time series that match a filter.</td>
</tr>
<tr>
    <td><a href="#organizations_time_series_list"><CopyableCode code="organizations_time_series_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a></td>
    <td><a href="#parameter-aggregation.alignment_period"><code>aggregation.alignment_period</code></a>, <a href="#parameter-aggregation.cross_series_reducer"><code>aggregation.cross_series_reducer</code></a>, <a href="#parameter-aggregation.group_by_fields"><code>aggregation.group_by_fields</code></a>, <a href="#parameter-aggregation.per_series_aligner"><code>aggregation.per_series_aligner</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-interval.end_time"><code>interval.end_time</code></a>, <a href="#parameter-interval.start_time"><code>interval.start_time</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-secondary_aggregation.alignment_period"><code>secondary_aggregation.alignment_period</code></a>, <a href="#parameter-secondary_aggregation.cross_series_reducer"><code>secondary_aggregation.cross_series_reducer</code></a>, <a href="#parameter-secondary_aggregation.group_by_fields"><code>secondary_aggregation.group_by_fields</code></a>, <a href="#parameter-secondary_aggregation.per_series_aligner"><code>secondary_aggregation.per_series_aligner</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists time series that match a filter.</td>
</tr>
<tr>
    <td><a href="#projects_time_series_list"><CopyableCode code="projects_time_series_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-aggregation.alignment_period"><code>aggregation.alignment_period</code></a>, <a href="#parameter-aggregation.cross_series_reducer"><code>aggregation.cross_series_reducer</code></a>, <a href="#parameter-aggregation.group_by_fields"><code>aggregation.group_by_fields</code></a>, <a href="#parameter-aggregation.per_series_aligner"><code>aggregation.per_series_aligner</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-interval.end_time"><code>interval.end_time</code></a>, <a href="#parameter-interval.start_time"><code>interval.start_time</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-secondary_aggregation.alignment_period"><code>secondary_aggregation.alignment_period</code></a>, <a href="#parameter-secondary_aggregation.cross_series_reducer"><code>secondary_aggregation.cross_series_reducer</code></a>, <a href="#parameter-secondary_aggregation.group_by_fields"><code>secondary_aggregation.group_by_fields</code></a>, <a href="#parameter-secondary_aggregation.per_series_aligner"><code>secondary_aggregation.per_series_aligner</code></a>, <a href="#parameter-view"><code>view</code></a></td>
    <td>Lists time series that match a filter.</td>
</tr>
<tr>
    <td><a href="#projects_time_series_create"><CopyableCode code="projects_time_series_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates or adds data to one or more time series. The response is empty if all time series in the request were written. If any time series could not be written, a corresponding failure message is included in the error response. This method does not support resource locations constraint of an organization policy (https://cloud.google.com/resource-manager/docs/organization-policy/defining-locations#setting_the_organization_policy).</td>
</tr>
<tr>
    <td><a href="#projects_time_series_query"><CopyableCode code="projects_time_series_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Queries time series by using Monitoring Query Language (MQL). We recommend using PromQL instead of MQL. For more information about the status of MQL, see the MQL deprecation notice (https://cloud.google.com/stackdriver/docs/deprecations/mql).</td>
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
<tr id="parameter-folders_id">
    <td><CopyableCode code="folders_id" /></td>
    <td><code>string</code></td>
    <td> (wire: foldersId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-aggregation.alignment_period">
    <td><CopyableCode code="aggregation.alignment_period" /></td>
    <td><code>string (google-duration)</code></td>
    <td> (wire: aggregation.alignmentPeriod)</td>
</tr>
<tr id="parameter-aggregation.cross_series_reducer">
    <td><CopyableCode code="aggregation.cross_series_reducer" /></td>
    <td><code>string</code></td>
    <td> (wire: aggregation.crossSeriesReducer)</td>
</tr>
<tr id="parameter-aggregation.group_by_fields">
    <td><CopyableCode code="aggregation.group_by_fields" /></td>
    <td><code>string</code></td>
    <td> (wire: aggregation.groupByFields)</td>
</tr>
<tr id="parameter-aggregation.per_series_aligner">
    <td><CopyableCode code="aggregation.per_series_aligner" /></td>
    <td><code>string</code></td>
    <td> (wire: aggregation.perSeriesAligner)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-interval.end_time">
    <td><CopyableCode code="interval.end_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: interval.endTime)</td>
</tr>
<tr id="parameter-interval.start_time">
    <td><CopyableCode code="interval.start_time" /></td>
    <td><code>string (google-datetime)</code></td>
    <td> (wire: interval.startTime)</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-secondary_aggregation.alignment_period">
    <td><CopyableCode code="secondary_aggregation.alignment_period" /></td>
    <td><code>string (google-duration)</code></td>
    <td> (wire: secondaryAggregation.alignmentPeriod)</td>
</tr>
<tr id="parameter-secondary_aggregation.cross_series_reducer">
    <td><CopyableCode code="secondary_aggregation.cross_series_reducer" /></td>
    <td><code>string</code></td>
    <td> (wire: secondaryAggregation.crossSeriesReducer)</td>
</tr>
<tr id="parameter-secondary_aggregation.group_by_fields">
    <td><CopyableCode code="secondary_aggregation.group_by_fields" /></td>
    <td><code>string</code></td>
    <td> (wire: secondaryAggregation.groupByFields)</td>
</tr>
<tr id="parameter-secondary_aggregation.per_series_aligner">
    <td><CopyableCode code="secondary_aggregation.per_series_aligner" /></td>
    <td><code>string</code></td>
    <td> (wire: secondaryAggregation.perSeriesAligner)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="folders_time_series_list"
    values={[
        { label: 'folders_time_series_list', value: 'folders_time_series_list' },
        { label: 'organizations_time_series_list', value: 'organizations_time_series_list' },
        { label: 'projects_time_series_list', value: 'projects_time_series_list' }
    ]}
>
<TabItem value="folders_time_series_list">

Lists time series that match a filter.

```sql
SELECT
description,
metadata,
metric,
metricKind,
points,
resource,
unit,
valueType
FROM google.monitoring.time_series
WHERE folders_id = '{{ folders_id }}' -- required
AND aggregation.alignment_period = '{{ aggregation.alignment_period }}'
AND aggregation.cross_series_reducer = '{{ aggregation.cross_series_reducer }}'
AND aggregation.group_by_fields = '{{ aggregation.group_by_fields }}'
AND aggregation.per_series_aligner = '{{ aggregation.per_series_aligner }}'
AND filter = '{{ filter }}'
AND interval.end_time = '{{ interval.end_time }}'
AND interval.start_time = '{{ interval.start_time }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND secondary_aggregation.alignment_period = '{{ secondary_aggregation.alignment_period }}'
AND secondary_aggregation.cross_series_reducer = '{{ secondary_aggregation.cross_series_reducer }}'
AND secondary_aggregation.group_by_fields = '{{ secondary_aggregation.group_by_fields }}'
AND secondary_aggregation.per_series_aligner = '{{ secondary_aggregation.per_series_aligner }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="organizations_time_series_list">

Lists time series that match a filter.

```sql
SELECT
description,
metadata,
metric,
metricKind,
points,
resource,
unit,
valueType
FROM google.monitoring.time_series
WHERE organizations_id = '{{ organizations_id }}' -- required
AND aggregation.alignment_period = '{{ aggregation.alignment_period }}'
AND aggregation.cross_series_reducer = '{{ aggregation.cross_series_reducer }}'
AND aggregation.group_by_fields = '{{ aggregation.group_by_fields }}'
AND aggregation.per_series_aligner = '{{ aggregation.per_series_aligner }}'
AND filter = '{{ filter }}'
AND interval.end_time = '{{ interval.end_time }}'
AND interval.start_time = '{{ interval.start_time }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND secondary_aggregation.alignment_period = '{{ secondary_aggregation.alignment_period }}'
AND secondary_aggregation.cross_series_reducer = '{{ secondary_aggregation.cross_series_reducer }}'
AND secondary_aggregation.group_by_fields = '{{ secondary_aggregation.group_by_fields }}'
AND secondary_aggregation.per_series_aligner = '{{ secondary_aggregation.per_series_aligner }}'
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="projects_time_series_list">

Lists time series that match a filter.

```sql
SELECT
description,
metadata,
metric,
metricKind,
points,
resource,
unit,
valueType
FROM google.monitoring.time_series
WHERE projectsId = '{{ projectsId }}' -- required
AND aggregation.alignment_period = '{{ aggregation.alignment_period }}'
AND aggregation.cross_series_reducer = '{{ aggregation.cross_series_reducer }}'
AND aggregation.group_by_fields = '{{ aggregation.group_by_fields }}'
AND aggregation.per_series_aligner = '{{ aggregation.per_series_aligner }}'
AND filter = '{{ filter }}'
AND interval.end_time = '{{ interval.end_time }}'
AND interval.start_time = '{{ interval.start_time }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND secondary_aggregation.alignment_period = '{{ secondary_aggregation.alignment_period }}'
AND secondary_aggregation.cross_series_reducer = '{{ secondary_aggregation.cross_series_reducer }}'
AND secondary_aggregation.group_by_fields = '{{ secondary_aggregation.group_by_fields }}'
AND secondary_aggregation.per_series_aligner = '{{ secondary_aggregation.per_series_aligner }}'
AND view = '{{ view }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_time_series_create"
    values={[
        { label: 'projects_time_series_create', value: 'projects_time_series_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_time_series_create">

Creates or adds data to one or more time series. The response is empty if all time series in the request were written. If any time series could not be written, a corresponding failure message is included in the error response. This method does not support resource locations constraint of an organization policy (https://cloud.google.com/resource-manager/docs/organization-policy/defining-locations#setting_the_organization_policy).

```sql
INSERT INTO google.monitoring.time_series (
data__timeSeries,
projectsId
)
SELECT 
'{{ timeSeries }}',
'{{ projectsId }}'
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: time_series
  props:
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the time_series resource.
    - name: timeSeries
      description: |
        Required. The new data to be added to a list of time series. Adds at most one data point to each of several time series. The new data point must be more recent than any other point in its time series. Each TimeSeries value must fully specify a unique time series by supplying all label values for the metric and the monitored resource.The maximum number of TimeSeries objects per Create request is 200.
      value:
        - description: "{{ description }}"
          metadata:
            systemLabels: "{{ systemLabels }}"
            userLabels: "{{ userLabels }}"
          metric:
            labels: "{{ labels }}"
            type: "{{ type }}"
          metricKind: "{{ metricKind }}"
          points: "{{ points }}"
          resource:
            labels: "{{ labels }}"
            type: "{{ type }}"
          unit: "{{ unit }}"
          valueType: "{{ valueType }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_time_series_query"
    values={[
        { label: 'projects_time_series_query', value: 'projects_time_series_query' }
    ]}
>
<TabItem value="projects_time_series_query">

Queries time series by using Monitoring Query Language (MQL). We recommend using PromQL instead of MQL. For more information about the status of MQL, see the MQL deprecation notice (https://cloud.google.com/stackdriver/docs/deprecations/mql).

```sql
EXEC google.monitoring.time_series.projects_time_series_query 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"pageSize": {{ pageSize }}, 
"pageToken": "{{ pageToken }}", 
"query": "{{ query }}"
}'
;
```
</TabItem>
</Tabs>
